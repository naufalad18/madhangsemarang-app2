import React from 'react';

function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="container mx-auto px-4 text-center">
        <h3 className="font-bold text-lg mb-2">Madhang Semarang</h3>
        <p className="text-gray-400 mb-4">
          Aplikasi pencari tempat makan terbaik di Semarang.
        </p>
        <div className="flex justify-center space-x-4 mb-4">
          <a href="#home" className="hover:text-orange-300">Beranda</a>
          <a href="#explore" className="hover:text-orange-300">Jelajah Rasa</a>
          <a href="#forum" className="hover:text-orange-300">Ruang Warga</a>
          <a href="#events" className="hover:text-orange-300">Agenda</a>
        </div>
        <div className="border-t border-gray-700 mt-6 pt-6 text-sm text-gray-500">
          &copy; 2025 Madhang Semarang. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;