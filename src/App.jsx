import React, { useState, useEffect, useRef } from 'react'; // 1. Import useRef
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import EditorsChoice from './components/EditorsChoice';
import ExploreSection from './components/ExploreSection';
import ForumSection from './components/ForumSection';
import AgendaSection from './components/AgendaSection';
import Footer from './components/Footer';
import { Toaster } from 'react-hot-toast';

function App() {
  const [allRestaurants, setAllRestaurants] = useState([]);
  const [displayedRestaurants, setDisplayedRestaurants] = useState([]);
  const [activeCategory, setActiveCategory] = useState('Semua');

  // 2. Buat sebuah "penanda" (ref) untuk menunjuk ke section jelajah rasa
  const exploreSectionRef = useRef(null);

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/restaurants')
      .then(response => response.json())
      .then(data => {
        setAllRestaurants(data);
        setDisplayedRestaurants(data);
      })
      .catch(error => console.error("Error fetching data:", error));
  }, []);

  const handleSearch = (searchTerm) => {
    let filtered;
    if (!searchTerm) {
      filtered = allRestaurants;
    } else {
      filtered = allRestaurants.filter(resto =>
        resto.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    setDisplayedRestaurants(filtered);
    setActiveCategory('Semua'); // Reset filter kategori saat mencari

    // 3. Setelah mencari, perintahkan layar untuk scroll ke penanda
    if (exploreSectionRef.current) {
        exploreSectionRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };
  
  const handleFilter = (category) => {
    setActiveCategory(category);
    if (category === 'Semua') {
      setDisplayedRestaurants(allRestaurants);
      return;
    }
    const filtered = allRestaurants.filter(resto => resto.category === category);
    setDisplayedRestaurants(filtered);
  };

  return (
    <div>
      <Toaster position="top-center" reverseOrder={false} />
      <Navbar />
      <main>
        <HeroSection onSearch={handleSearch} />
        <EditorsChoice />
        {/* 4. Kirim "penanda" (ref) ini ke komponen ExploreSection */}
        <ExploreSection 
          ref={exploreSectionRef}
          restaurants={displayedRestaurants} 
          onFilter={handleFilter}
          activeCategory={activeCategory} 
        />
        <ForumSection />
        <AgendaSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;