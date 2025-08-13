import React from 'react';

// Komponen ini menerima 'videoId' dan fungsi 'onClose'
function VideoModal({ videoId, onClose }) {
  // Jika tidak ada videoId, jangan tampilkan apa-apa
  if (!videoId) return null; 

  const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1`;

  return (
    // Latar belakang gelap transparan
    <div 
      className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50"
      onClick={onClose} // Menutup modal saat latar belakang di-klik
    >
      {/* Kontainer modal */}
      <div 
        className="bg-white rounded-lg shadow-xl w-full max-w-2xl aspect-video relative"
        onClick={(e) => e.stopPropagation()} // Mencegah modal tertutup saat video di-klik
      >
        {/* Tombol Close (X) */}
        <button 
          onClick={onClose} 
          className="absolute -top-3 -right-3 bg-white text-black w-8 h-8 rounded-full text-xl font-bold flex items-center justify-center"
        >&times;</button>
        
        {/* Pemutar Video YouTube */}
        <iframe 
          src={embedUrl}
          title="Video YouTube"
          frameBorder="0" 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
          allowFullScreen
          className="w-full h-full rounded-lg"
        ></iframe>
      </div>
    </div>
  );
}

export default VideoModal;
