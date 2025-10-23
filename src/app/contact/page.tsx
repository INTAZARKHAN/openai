import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Contact: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 flex flex-col items-center justify-center p-6">
        <h1 className="text-3xl font-bold mb-4">Contact Us</h1>
        <p className="max-w-md text-center">
          For questions, feedback, or support, email us at <strong>support@aiqaapp.com</strong>.
        </p>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
