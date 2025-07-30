import React, { forwardRef } from 'react'; // 1. Import forwardRef
import RestoListItem from './RestoListItem';

// 2. Bungkus komponen dengan forwardRef agar bisa menerima "penanda"
const ExploreSection = forwardRef(({ restaurants, onFilter, activeCategory }, ref) => {
  return (
    // 3. Pasang "penanda" (ref) di elemen section utama
    <section id="explore" className="bg-gray-100 py-12" ref={ref}>
      <div className="container mx-auto p-4">
        <h2 className="text-3xl font-bold mb-6 text-center">Jelajah Rasa</h2>
        
        <div className="flex flex-wrap justify-center mb-8 gap-2">
          <button 
            onClick={() => onFilter('Semua')} 
            className={`px-4 py-2 rounded-full ${activeCategory === 'Semua' ? 'bg-orange-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-200'}`}
          >
            Semua
          </button>
          <button 
            onClick={() => onFilter('Legendaris')}
            className={`px-4 py-2 rounded-full ${activeCategory === 'Legendaris' ? 'bg-orange-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-200'}`}
          >
            Legendaris
          </button>
          <button 
            onClick={() => onFilter('Kafe')}
            className={`px-4 py-2 rounded-full ${activeCategory === 'Kafe' ? 'bg-orange-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-200'}`}
          >
            Kafe
          </button>
          <button 
            onClick={() => onFilter('Jajanan')}
            className={`px-4 py-2 rounded-full ${activeCategory === 'Jajanan' ? 'bg-orange-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-200'}`}
          >
            Jajanan
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {restaurants.map((resto) => (
            <RestoListItem 
              key={resto.id}
              id={resto.id}
              image={resto.image_url}
              name={resto.name}
              location={resto.location}
            />
          ))}
        </div>
      </div>
    </section>
  );
});

export default ExploreSection;