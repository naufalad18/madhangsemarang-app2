import React, { useState } from 'react';

// Komponen ini sekarang menerima prop 'onSearch'
function HeroSection({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearchClick = () => {
    // Panggil fungsi onSearch dari induk dan kirimkan isi pencarian
    onSearch(searchTerm);
  };

  const heroStyle = {
    backgroundImage: "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1887&auto.format&fit=crop')",
  };

  return (
    <section id="beranda" style={heroStyle} className="h-[400px] bg-cover bg-center flex items-center justify-center text-white">
      <div className="text-center p-4">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Temukan Surga Kuliner Semarang</h1>
        <p className="mb-6 max-w-lg mx-auto">Satu tempat untuk semua informasi kuliner, dari warung legendaris hingga kafe kekinian.</p>
        <div className="relative max-w-md mx-auto">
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