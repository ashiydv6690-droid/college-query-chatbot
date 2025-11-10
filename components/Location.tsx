import React, { useState } from 'react';
import { LocationIcon } from './icons/LocationIcon';

interface LocationProps {
  collegeName: string;
  setCollegeName: (name: string) => void;
}

const Location: React.FC<LocationProps> = ({ collegeName, setCollegeName }) => {
  const [inputCollege, setInputCollege] = useState(collegeName);

  const handleUpdateCollege = (e: React.FormEvent) => {
    e.preventDefault();
    if(inputCollege.trim()) {
      setCollegeName(inputCollege.trim());
    }
  };
  
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(collegeName)}&t=&z=13&ie=UTF8&iwloc=&output=embed`;

  return (
    <section id="location" className="py-20 px-4 sm:px-8 md:px-16 bg-[#0E0E10]">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold">Find A College On The Map</h2>
          <p className="text-gray-400 mt-2">Enter a college name to update the location.</p>
        </div>
        
        <form onSubmit={handleUpdateCollege} className="max-w-xl mx-auto mb-12 flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            value={inputCollege}
            onChange={(e) => setInputCollege(e.target.value)}
            placeholder="Enter college name..."
            className="flex-1 bg-[#1E1E24] border border-gray-700 rounded-md py-3 px-4 text-white placeholder-gray-500 focus:ring-2 focus:ring-[#4A90E2] focus:outline-none"
          />
          <button type="submit" className="bg-[#4A90E2] text-white py-3 px-8 rounded-md font-semibold hover:bg-opacity-90 transition-all duration-300">
            Update
          </button>
        </form>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Map Section */}
          <div className="w-full h-96 rounded-2xl overflow-hidden border-2 border-gray-800">
            <iframe
              src={mapSrc}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`${collegeName} Location`}
              key={collegeName} // Re-renders iframe when collegeName changes
            ></iframe>
          </div>

          {/* Details Section */}
          <div className="bg-[#1E1E24] p-8 rounded-2xl border border-gray-800">
             <div className="flex items-center mb-4">
               <div className="text-[#4A90E2] mr-4">
                  <LocationIcon />
               </div>
               <h3 className="text-2xl font-bold">{collegeName}</h3>
            </div>
            <p className="text-gray-300 mb-4">
              Explore the campus environment for students at {collegeName}. (Details below are for demonstration purposes).
            </p>
            <div className="space-y-3 text-gray-400">
               <p><strong className="text-white font-semibold">Address:</strong> 123 University Drive, Knowledge City, 12345</p>
               <p><strong className="text-white font-semibold">Admissions Office Hours:</strong> Mon - Fri, 9:00 AM - 5:00 PM</p>
               <p><strong className="text-white font-semibold">Phone:</strong> (123) 456-7890</p>
               <p><strong className="text-white font-semibold">Email:</strong> visit@{collegeName.toLowerCase().replace(/\s/g, '')}.edu</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;