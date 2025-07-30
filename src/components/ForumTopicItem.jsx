import React from 'react';
import { Link } from 'react-router-dom'; // Pastikan Link di-import

// Terima prop 'id' untuk topik
function ForumTopicItem({ id, avatar, name, time, title, replyCount }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <div className="flex items-center mb-2">
        <img src={avatar} alt="Profil" className="w-10 h-10 rounded-full" />
        <div className="ml-3">
          <h4 className="font-bold">{name}</h4>
          <p className="text-xs text-gray-500">{time}</p>
        </div>
      </div>
      <h3 className="font-semibold text-lg mb-2">{title}</h3>
      <div className="flex justify-between items-center text-sm text-gray-600">
        <span><i className="fas fa-comment"></i> {replyCount} Balasan</span>
        {/* Ganti <a> dengan <Link> dan arahkan ke URL yang benar */}
        <Link to={`/forum/${id}`} className="text-orange-600 hover:underline font-semibold">
          Lihat & Balas Diskusi
        </Link>
      </div>
    </div>
  );
}

export default ForumTopicItem;