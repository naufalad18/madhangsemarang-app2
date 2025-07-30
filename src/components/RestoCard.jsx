import React from 'react';

// Komponen ini menerima props: image, name, dan location
function RestoCard({ image, name, location }) {
  return (
    <div className="resto-card bg-white rounded-lg shadow-md overflow-hidden">
      <img src={image} alt={name} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="font-bold text-xl">{name}</h3>
        <p className="text-gray-600">{location}</p>
      </div>
    </div>
  );
}

export default RestoCard;