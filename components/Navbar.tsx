import React from 'react';

interface NavbarProps {
  collegeName: string;
}

const Navbar: React.FC<NavbarProps> = ({ collegeName }) => {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const href = e.currentTarget.getAttribute('href');
    if (!href) return;
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
      });
    }
  };

  const nameParts = collegeName.split(' ');
  const firstWord = nameParts.shift();
  const restOfName = nameParts.join(' ');

  return (
    <header className="py-6 px-4 sm:px-8 md:px-16 absolute top-0 left-0 w-full z-30">
      <nav className="container mx-auto flex justify-between items-center">
        <a href="#home" onClick={handleScroll} className="text-xl md:text-2xl font-bold text-white tracking-wider">
          <span className="text-[#4A90E2]">{firstWord}</span> {restOfName}
        </a>
        <div className="hidden md:flex items-center space-x-8">
          <a href="#home" onClick={handleScroll} className="hover:text-[#4A90E2] transition-colors duration-300">Home</a>
          <a href="#features" onClick={handleScroll} className="hover:text-[#4A90E2] transition-colors duration-300">Features</a>
          <a href="#location" onClick={handleScroll} className="hover:text-[#4A90E2] transition-colors duration-300">Location</a>
          <a href="#contact" onClick={handleScroll} className="hover:text-[#4A90E2] transition-colors duration-300">Contact</a>
        </div>
        <a href="#contact" onClick={handleScroll} className="hidden md:inline-block bg-[#4A90E2] text-white py-2 px-6 rounded-md font-semibold hover:bg-opacity-90 transition-all duration-300">
          Get In Touch
        </a>
        <button className="md:hidden text-white">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </nav>
    </header>
  );
};

export default Navbar;