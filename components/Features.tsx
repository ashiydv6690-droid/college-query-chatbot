import React from 'react';
import { AnswerIcon } from './icons/AnswerIcon';
import { SearchIcon } from './icons/SearchIcon';
import { VoiceIcon } from './icons/VoiceIcon';
import { HelpdeskIcon } from './icons/HelpdeskIcon';


interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => (
  <div className="bg-[#1E1E24] p-8 rounded-2xl border border-gray-800 hover:border-[#4A90E2] hover:scale-105 transition-all duration-300 ease-in-out">
    <div className="text-[#4A90E2] mb-4">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-2">{title}</h3>
    <p className="text-gray-400">{description}</p>
  </div>
);

const Features: React.FC = () => {
  const features = [
    {
      icon: <AnswerIcon />,
      title: "Instant Answers",
      description: "Get immediate, AI-powered responses to your questions 24/7."
    },
    {
      icon: <SearchIcon />,
      title: "Smart Search",
      description: "Our AI understands context to find the exact information you need."
    },
    {
      icon: <VoiceIcon />,
      title: "Voice Query",
      description: "Ask questions naturally with your voice for a hands-free experience."
    },
    {
      icon: <HelpdeskIcon />,
      title: "Student Helpdesk",
      description: "A centralized hub for support on various student services and resources."
    }
  ];

  return (
    <section id="features" className="py-20 px-4 sm:px-8 md:px-16">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold">Why Choose Us?</h2>
          <p className="text-gray-400 mt-2">Features designed for the modern student.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;