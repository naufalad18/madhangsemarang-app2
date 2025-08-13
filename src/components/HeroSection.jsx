import React, { useState, useEffect } from 'react';

function HeroSection({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState('');
  
  // 1. Siapkan state untuk animasi
  const fullTagline = "Jelajahi Rasa Asli Kota Semarang.";
  const [tagline, setTagline] = useState('');
  const [index, setIndex] = useState(0);

  // 2. Gunakan useEffect untuk menjalankan animasi saat komponen dimuat
  useEffect(() => {
    // Hentikan jika semua teks sudah diketik
    if (index >= fullTagline.length) return;

    // Tambahkan satu huruf setiap 100 milidetik
    const timeoutId = setTimeout(() => {
      setTagline(currentTagline => currentTagline + fullTagline.charAt(index));
      setIndex(currentIndex => currentIndex + 1);
    }, 100);

    // Membersihkan timeout saat komponen di-unmount atau di-render ulang
    return () => clearTimeout(timeoutId);
  }, [index]); // Efek ini akan berjalan setiap kali index berubah

  const handleSearchClick = () => {
    onSearch(searchTerm);
  };

  const heroStyle = {
    backgroundImage: "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1887&auto.format&fit=crop')",
  };

  return (
    <section id="beranda" style={heroStyle} className="h-[400px] bg-cover bg-center flex items-center justify-center text-white">
      <div className="p-4 flex flex-col items-center">
        
        <div className="mb-6 h-24 md:h-20 flex items-center justify-center">
          <h1 className="text-4xl md:text-5xl font-bold italic text-orange-200 text-center">
            {/* 3. Tampilkan tagline yang sedang diketik & kursor */}
            <span>{tagline}</span>
            <span className="animate-blink">|</span>
          </h1>
        </div>

        <p className="mb-6 max-w-lg text-center">
          Madhang Semarang adalah sebuah platform digital berbasis web yang didedikasikan untuk menjadi direktori kuliner terlengkap dan pusat komunitas pecinta makanan di Kota Semarang.
        </p>
        
        <div className="relative max-w-md mx-auto w-full">
          <input 
            type="text" 
            placeholder="Cari soto, lumpia, atau nasi ayam..." 
            className="w-full p-3 rounded-full text-gray-800 shadow-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button 
            onClick={handleSearchClick} 
            className="absolute right-1 top-1/2 -translate-y-1/2 bg-orange-500 text-white p-2 rounded-full hover:bg-orange-600"
          >
            <i className="fas fa-search"></i>
          </button>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
