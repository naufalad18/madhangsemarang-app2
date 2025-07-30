import React from 'react';
import RestoCard from './RestoCard'; // Import komponen kartu kita

function EditorsChoice() {
  return (
    <section className="container mx-auto my-12 p-4">
      <h2 className="text-3xl font-bold mb-6 text-center">
        Pilihan Editor <i className="fas fa-crown text-yellow-400"></i>
      </h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Menggunakan RestoCard dengan data yang berbeda-beda */}
        <RestoCard 
          image="https://images.unsplash.com/photo-1625938139281-5028a3f8b0c5?q=80&w=1887&auto=format&fit=crop"
          name="Lumpia Gang Lombok"
          location="Kota Lama"
        />
        <RestoCard 
          image="https://images.unsplash.com/photo-1598214886806-2c5b5FE3c154?q=80&w=2070&auto=format&fit=crop"
          name="Soto Bangkong"
          location="Jl. Brigjen Katamso"
        />
        <RestoCard 
          image="https://images.unsplash.com/photo-1607532941433-304659e8198a?q=80&w=1978&auto=format&fit=crop"
          name="Nasi Ayam Bu Wido"
          location="Jl. Melati Selatan"
        />
      </div>
    </section>
  );
}

export default EditorsChoice;