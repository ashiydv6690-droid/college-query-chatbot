import React from 'react';

export const BotIcon: React.FC<React.ComponentProps<'div'>> = (props) => (
  <div className="w-8 h-8 rounded-full bg-[#1E1E24] flex items-center justify-center border-2 border-[#4A90E2]" {...props}>
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-[#4A90E2]" viewBox="0 0 20 20" fill="currentColor">
      <path d="M10 9a3 3 0 100-6 3 3 0 000 6z" />
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a4 4 0 00-3.446 6.032l-2.261 2.26a1 1 0 101.414 1.414l2.26-2.26a4 4 0 102.032-7.446z" clipRule="evenodd" />
    </svg>
  </div>
);