import React, { useState } from 'react';
import RestoCard from './RestoCard';
import VideoModal from './VideoModal';

function EditorsChoice() {
  const [playingVideoId, setPlayingVideoId] = useState(null);

  const editorPicks = [
    { 
      id: 1, 
      videoId: "0Y7Z4obQA7I", 
      // --- PERUBAHAN DI SINI ---
      image: "/lumpia.jpg", // Mengarah ke public/lumpia.jpg
      name: "Lumpia Gang Lombok", 
      location: "Kota Lama"
    },
    { 
      id: 2, 
      videoId: "sY6UWd4DHuo", 
      // --- PERUBAHAN DI SINI ---
      image: "/soto.jpg", // Mengarah ke public/soto.jpg
      name: "Soto Bangkong", 
      location: "Jl. Brigjen Katamso"
    },
    { 
      id: 3, 
      videoId: "ucVM8dLpNLo", 
      // --- PERUBAHAN DI SINI ---
      image: "/nasiayam.jpeg", // Mengarah ke public/nasi-ayam.jpg
      name: "Nasi Ayam Bu Wido", 
      location: "Jl. Melati Selatan"
    }
  ];

  const duplicatedPicks = [...editorPicks, ...editorPicks];

  return (
    <>
      <VideoModal videoId={playingVideoId} onClose={() => setPlayingVideoId(null)} />

      <section className="container mx-auto my-12 p-4">
        <h2 className="text-3xl font-bold mb-6 text-center">
          Pilihan Editor <i className="fas fa-crown text-yellow-400"></i>
        </h2>
        
        <div className="w-full overflow-hidden relative">
          <div className="absolute top-0 bottom-0 left-0 w-16 bg-gradient-to-r from-gray-50 to-transparent z-10"></div>
          <div className="absolute top-0 bottom-0 right-0 w-16 bg-gradient-to-l from-gray-50 to-transparent z-10"></div>

          <div className="flex w-[calc(250px*6)] scrolling-wrapper hover:animate-paused">
            {duplicatedPicks.map((resto, index) => (
              <div key={index} className="w-[250px] mx-4 flex-shrink-0 relative">
                <RestoCard 
                  image={resto.image}
                  name={resto.name}
                  location={resto.location}
                />
                <button 
                  onClick={() => setPlayingVideoId(resto.videoId)}
                  className="absolute bottom-2 right-2 bg-orange-600 text-white px-3 py-1 rounded-md text-sm font-semibold flex items-center gap-1 hover:bg-orange-700"
                >
                  <i className="fas fa-play-circle"></i> Preview
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default EditorsChoice;
