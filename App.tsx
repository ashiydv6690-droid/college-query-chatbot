import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Location from './components/Location';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import { ChatIcon } from './components/icons/ChatIcon';

function App() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [collegeName, setCollegeName] = useState('Prestige University');

  return (
    <div className="bg-[#0E0E10] text-white min-h-screen overflow-x-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-black opacity-50 z-0" 
           style={{
             backgroundImage: 'radial-gradient(circle at 10% 10%, rgba(74, 144, 226, 0.1) 0%, transparent 30%), radial-gradient(circle at 80% 90%, rgba(30, 30, 36, 0.3) 0%, transparent 40%)',
             filter: 'blur(100px)'
           }}>
      </div>
      <div className="relative z-10">
        <Navbar collegeName={collegeName} />
        <main>
          <Hero onStartChat={() => setIsChatOpen(true)} />
          <Features />
          <Location collegeName={collegeName} setCollegeName={setCollegeName} />
        </main>
        <Footer collegeName={collegeName} />
      </div>
      
      <Chatbot 
        isOpen={isChatOpen} 
        onClose={() => setIsChatOpen(false)} 
        collegeName={collegeName} 
      />

      {!isChatOpen && (
        <button
          onClick={() => setIsChatOpen(true)}
          className="fixed bottom-8 right-8 bg-[#4A90E2] text-white p-4 rounded-full shadow-lg shadow-blue-500/20 hover:scale-110 transition-transform duration-300 ease-in-out z-50 animate-pulse"
          aria-label="Open Chat"
        >
          <ChatIcon className="w-8 h-8" />
        </button>
      )}
    </div>
  );
}

export default App;