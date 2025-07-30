import React from 'react';
import { Link } from 'react-router-dom'; // 1. Import Link

// 2. Terima prop 'id'
function RestoListItem({ id, image, name, location }) { 
  return (
    <div className="bg-white p-4 rounded-lg shadow-md flex items-center">
      <img src={image} alt={name} className="w-24 h-24 rounded-lg object-cover" />
      <div className="ml-4">
        <h3 className="font-bold text-lg">{name}</h3>
        <p className="text-sm text-gray-600">{location}</p>
        {/* 3. Ganti tag <a> dengan <Link> dan arahkan ke URL dinamis */}
        <Link 
          to={`/restoran/${id}`} 
          className="text-sm text-orange-600 hover:underline mt-2 inline-block"
        >
          Lihat Detail
        </Link>
      </div>
    </div>
  );
}

export default RestoListItem;