import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

function EditRestaurantPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token } = useAuth();
  
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`http://127.0.0.1:8000/api/restaurants/${id}`)
      .then(response => response.json())
      .then(data => {
        setName(data.name);
        setLocation(data.location);
        setCategory(data.category);
        setDescription(data.description);
        setLoading(false);
      });
  }, [id]);

  const handleSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData();
    formData.append('name', name);
    formData.append('location', location);
    formData.append('category', category);
    formData.append('description', description);
    
    // Menggunakan POST sebagai workaround untuk PUT
    fetch(`http://127.0.0.1:8000/api/restaurants/update/${id}`, {
      method: 'POST',
      headers: { 'Accept': 'application/json', 'Authorization': `Bearer ${token}` },
      body: formData,
    })
    .then(response => {
      if(response.ok) {
        alert('Data restoran berhasil diperbarui!');
        window.location.href = '/'; 
      } else {
        alert('Gagal memperbarui data.');
      }
    });
  };

  if (loading) return <div className="text-center p-8">Loading data restoran...</div>;

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold mb-6">Edit Restoran</h1>
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md">
        <div className="mb-4">
          <label htmlFor="name" className="block font-semibold mb-1">Nama Restoran</label>
          <input type="text" id="name" value={name} onChange={e => setName(e.target.value)} className="w-full p-2 border rounded" required />
        </div>
        <div className="mb-4">
          <label htmlFor="location" className="block font-semibold mb-1">Lokasi</label>
          <input type="text" id="location" value={location} onChange={e => setLocation(e.target.value)} className="w-full p-2 border rounded" required />
        </div>
        <div className="mb-4">
          <label htmlFor="category" className="block font-semibold mb-1">Kategori</label>
          <input type="text" id="category" value={category} onChange={e => setCategory(e.target.value)} className="w-full p-2 border rounded" required />
        </div>
        <div className="mb-4">
          <label htmlFor="description" className="block font-semibold mb-1">Deskripsi</label>
          <textarea id="description" rows="4" value={description} onChange={e => setDescription(e.target.value)} className="w-full p-2 border rounded" required></textarea>
        </div>
        <div className="flex gap-4">
          <button type="submit" className="px-6 py-2 bg-orange-500 text-white rounded-full font-semibold hover:bg-orange-600">Simpan Perubahan</button>
          <Link to={`/restoran/${id}`} className="px-6 py-2 bg-gray-300 text-gray-800 rounded-full font-semibold hover:bg-gray-400">Batal</Link>
        </div>
      </form>
    </div>
  );
}

export default EditRestaurantPage;