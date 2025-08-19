import React, { forwardRef } from 'react';
import RestoListItem from './RestoListItem';

// Terima satu prop baru: allRestaurants
const ExploreSection = forwardRef(({ restaurants, onFilter, activeCategory, allRestaurants }, ref) => {
  
  // --- PERUBAHAN UTAMA DI SINI ---
  // Buat daftar kategori secara dinamis dari semua data restoran
  const categories = [
    'Semua', 
    // Ambil semua nilai 'category' dari allRestaurants
    // Gunakan 'Set' untuk menghapus duplikat
    ...new Set(allRestaurants.map(resto => resto.category))
  ];

  const handleFilterChange = (event) => {
    onFilter(event.target.value);
  };

  return (
    <section id="explore" className="bg-gray-100 py-12" ref={ref}>
      <div className="container mx-auto p-4">
        <h2 className="text-3xl font-bold mb-6 text-center">Jelajah Rasa</h2>
        
        <div className="flex justify-center mb-8">
          <div className="relative">
            <select 
              onChange={handleFilterChange}
              value={activeCategory}
              className="appearance-none w-64 bg-white border border-gray-300 text-gray-700 py-3 px-4 pr-8 rounded-full leading-tight focus:outline-none focus:bg-white focus:border-orange-500"
            >
              {/* Sekarang daftar option di-generate secara dinamis */}
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
              <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {restaurants.map((resto) => {
            const imageUrl = resto.image_url 
              ? `http://127.0.0.1:8000/storage/${resto.image_url}` 
              : `https://placehold.co/100x100?text=${resto.name}`;

            return (
              <RestoListItem 
                key={resto.id}
                id={resto.id}
                image={imageUrl}
                name={resto.name}
                location={resto.location}
              />
            )
          })}
        </div>
      </div>
    </section>
  );
});

export default ExploreSection;
