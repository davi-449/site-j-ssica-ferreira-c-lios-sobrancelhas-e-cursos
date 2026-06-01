import React from 'react';

const Map = () => {
  return (
    <div className="w-full">
      <iframe 
        className="w-full h-[400px] rounded-2xl shadow-xl border-0" 
        loading="lazy" 
        allowFullScreen 
        src="https://maps.google.com/maps?q=-23.689665,-46.43606&z=15&output=embed"
      ></iframe>
    </div>
  );
};

export default Map;