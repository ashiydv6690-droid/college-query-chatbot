import React from 'react';

export const UserIcon: React.FC<React.ComponentProps<'div'>> = (props) => (
  <div className="w-8 h-8 rounded-full bg-[#4A90E2] flex items-center justify-center border-2 border-blue-300" {...props}>
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
    </svg>
  </div>
);