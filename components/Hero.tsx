import React from 'react';

interface HeroProps {
  onStartChat: () => void;
}

const Hero: React.FC<HeroProps> = ({ onStartChat }) => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center text-center px-4">
      <div className="container mx-auto">
        <h1 className="text-5xl md:text-7xl font-extrabold mb-4 animate-fade-in-down">
          <span className="bg-gradient-to-r from-[#4A90E2] via-blue-300 to-[#4A90E2] bg-clip-text text-transparent">
            Your Smart College
          </span>
          <span className="block text-white">Assistant</span>
        </h1>
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-300 mb-8 animate-fade-in-up">
          Instant answers to all your college-related questions. Admissions, courses, faculty, events – we've got you covered.
        </p>
        <button 
          onClick={onStartChat}
          className="bg-[#4A90E2] text-white py-3 px-10 rounded-full font-bold text-lg hover:scale-105 transform transition-all duration-300 ease-in-out shadow-lg shadow-blue-500/20"
        >
          Start Chat
        </button>
      </div>
    </section>
  );
};

export default Hero;