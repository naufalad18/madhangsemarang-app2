import React, { useState, useRef, useEffect } from 'react';

function AudioPlayer() {
  // State untuk melacak apakah musik sedang diputar atau tidak
  const [isPlaying, setIsPlaying] = useState(false);
  // Ref untuk menunjuk ke elemen audio HTML
  const audioRef = useRef(null);

  // Fungsi untuk toggle play/pause
  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  useEffect(() => {
    // Pastikan audio berhenti jika pengguna meninggalkan halaman
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  return (
    <div>
      {/* Elemen audio yang tersembunyi */}
      <audio ref={audioRef} src="/tiamonika.mp3" loop />

      {/* Tombol yang akan muncul di pojok kanan bawah */}
      <button 
        onClick={togglePlay}
        className="fixed bottom-6 right-6 z-50 bg-orange-500 text-white w-12 h-12 rounded-full shadow-lg flex items-center justify-center hover:bg-orange-600 transition"
        aria-label={isPlaying ? 'Hentikan musik' : 'Putar musik'}
      >
        {/* Ikon akan berubah antara play dan pause */}
        <i className={`fas ${isPlaying ? 'fa-pause' : 'fa-play'}`}></i>
      </button>
    </div>
  );
}

export default AudioPlayer;