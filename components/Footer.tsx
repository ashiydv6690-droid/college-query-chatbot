import React from 'react';
import { TwitterIcon, FacebookIcon, LinkedinIcon } from './icons/SocialIcons';

interface FooterProps {
  collegeName: string;
}

const Footer: React.FC<FooterProps> = ({ collegeName }) => {
  return (
    <footer id="contact" className="bg-[#1E1E24] text-gray-300 py-12 px-4 sm:px-8 md:px-16">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        <div>
          <h3 className="text-lg font-bold text-white mb-2">{collegeName}</h3>
          <p className="text-sm">123 University Drive, Knowledge City, 12345</p>
        </div>
        <div>
          <h3 className="text-lg font-bold text-white mb-2">Contact Us</h3>
          <p className="text-sm">Email: admissions@{collegeName.toLowerCase().replace(/\s/g, '')}.edu</p>
          <p className="text-sm">Phone: (123) 456-7890</p>
        </div>
        <div>
          <h3 className="text-lg font-bold text-white mb-2">Follow Us</h3>
          <div className="flex justify-center md:justify-start space-x-4">
            <a href="#" className="hover:text-[#4A90E2] transition-colors"><TwitterIcon /></a>
            <a href="#" className="hover:text-[#4A90E2] transition-colors"><FacebookIcon /></a>
            <a href="#" className="hover:text-[#4A90E2] transition-colors"><LinkedinIcon /></a>
          </div>
        </div>
      </div>
      <div className="text-center text-gray-500 mt-8 pt-8 border-t border-gray-700">
        <p>&copy; {new Date().getFullYear()} {collegeName}. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;