import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';

function EditEventPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token } = useAuth();
  
  const [formData, setFormData] = useState({ title: '', description: '', location: '', event_date: '' });
  const [loading, setLoading] = useState(true);

  // Ambil data event yang ada untuk mengisi form
  useEffect(() => {
    if (!token) return;
    fetch(`http://127.0.0.1:8000/api/admin/events/${id}`, {
        headers: { 'Accept': 'application/json', 'Authorization': `Bearer ${token}` }
    })
    .then(res => res.json())
    .then(data => {
      setFormData({
        title: data.title,
        description: data.description,
        location: data.location,
        event_date: data.event_date,
      });
      setLoading(false);
    });
  }, [id, token]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const toastId = toast.loading('Memperbarui agenda...');
    try {
        const response = await fetch(`http://127.0.0.1:8000/api/admin/events/${id}`, {
            method: 'PUT',
            headers: {
                'Accept': 'application/json',
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData),
        });
        if (!response.ok) throw new Error('Gagal memperbarui data.');
        toast.success('Agenda berhasil diperbarui!', { id: toastId });
        navigate('/admin/dashboard');
    } catch (error) {
        toast.error(error.message, { id: toastId });
    }
  };

  if (loading) {
    return <div className="text-center p-8">Memuat data agenda...</div>;
  }

  return (
    <div className="container mx-auto p-8 max-w-2xl">
      <h1 className="text-4xl font-bold mb-6">Edit Agenda Kuliner</h1>
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md">
        <div className="grid md:grid-cols-2 gap-4">
          <input type="text" name="title" value={formData.title} onChange={handleChange} placeholder="Judul Agenda" className="w-full p-2 border rounded" required />
          <input type="date" name="event_date" value={formData.event_date} onChange={handleChange} className="w-full p-2 border rounded" required />
          <input type="text" name="location" value={formData.location} onChange={handleChange} placeholder="Lokasi" className="w-full p-2 border rounded" required />
          <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Deskripsi" className="w-full p-2 border rounded md:col-span-2" required></textarea>
        </div>
        <div className="flex gap-4 mt-4">
          <button type="submit" className="px-6 py-2 bg-orange-500 text-white rounded-full font-semibold hover:bg-orange-600">Simpan Perubahan</button>
          <Link to="/admin/dashboard" className="px-6 py-2 bg-gray-300 text-gray-800 rounded-full font-semibold hover:bg-gray-400">Batal</Link>
        </div>
      </form>
    </div>
  );
}

export default EditEventPage;