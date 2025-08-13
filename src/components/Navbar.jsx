import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout } = useAuth();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="bg-orange-600 text-white p-4 sticky top-0 z-50 shadow-md">
      <nav className="container mx-auto flex justify-between items-center">
        {/* --- PERUBAHAN DI SINI: Tambahkan Logo --- */}
        <a href="#beranda" className="flex items-center gap-3">
          {/* Logo akan diambil dari folder 'public' */}
          <img src="/logo.png" alt="Logo Madhang Semarang" className="h-8 w-8" /> 
          <span className="text-2xl font-bold">Madhang Semarang</span>
        </a>
        
        <button onClick={toggleMenu} className="md:hidden text-2xl" aria-label="Buka Menu">
          <i className="fas fa-bars"></i>
        </button>

        <div className="hidden md:flex items-center space-x-6">
          <a href="#beranda" className="hover:text-orange-200">Beranda</a>
          <a href="#explore" className="hover:text-orange-200">Jelajah Rasa</a>
          <a href="#forum" className="hover:text-orange-200">Ruang Warga</a>
          <a href="#events" className="hover:text-orange-200">Agenda</a>
          <Link to="/suggest" className="hover:text-orange-200">Sarankan Tempat</Link>
          
          {user ? (
            <>
              {user.is_admin === 1 && (
                <Link to="/admin/dashboard" className="font-semibold hover:text-orange-200">Admin</Link>
              )}
              <span className="font-semibold">Halo, {user.name}</span>
              <button onClick={logout} className="bg-orange-700 hover:bg-orange-800 px-3 py-1 rounded-md">
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="bg-white text-orange-600 font-semibold px-4 py-1 rounded-full hover:bg-orange-100">
              Login
            </Link>
          )}
        </div>
      </nav>

      {isMenuOpen && (
        <div className="md:hidden mt-4">
          <a href="#beranda" className="block py-2 px-4 hover:bg-orange-700 rounded" onClick={toggleMenu}>Beranda</a>
          <a href="#explore" className="block py-2 px-4 hover:bg-orange-700 rounded" onClick={toggleMenu}>Jelajah Rasa</a>
          <a href="#forum" className="block py-2 px-4 hover:bg-orange-700 rounded" onClick={toggleMenu}>Ruang Warga</a>
          <a href="#events" className="block py-2 px-4 hover:bg-orange-700 rounded" onClick={toggleMenu}>Agenda</a>
          <Link to="/suggest" className="block py-2 px-4 hover:bg-orange-700 rounded" onClick={toggleMenu}>Sarankan Tempat</Link>
           <div className="border-t border-orange-500 mt-2 pt-2">
            {user ? (
                <>
                  {user.is_admin === 1 && (
                    <Link to="/admin/dashboard" className="block py-2 px-4 hover:bg-orange-700 rounded" onClick={toggleMenu}>Dasbor Admin</Link>
                  )}
                  <span className="block py-2 px-4 font-semibold">Halo, {user.name}</span>
                  <button onClick={() => { logout(); toggleMenu(); }} className="w-full text-left block py-2 px-4 hover:bg-orange-700 rounded">
                    Logout
                  </button>
                </>
              ) : (
                <Link to="/login" className="block py-2 px-4 hover:bg-orange-700 rounded" onClick={toggleMenu}>Login</Link>
              )}
           </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;