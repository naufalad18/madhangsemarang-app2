import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';

function SuggestPage() {
    const { user, token } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '',
        location: '',
        category: '',
        description: '',
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        
        const submissionData = new FormData();
        submissionData.append('name', formData.name);
        submissionData.append('location', formData.location);
        submissionData.append('category', formData.category);
        submissionData.append('description', formData.description);

        const toastId = toast.loading('Mengirim saran Anda...');

        try {
            const response = await fetch('http://127.0.0.1:8000/api/restaurants/suggest', {
                method: 'POST',
                headers: {
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
                body: submissionData,
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Gagal mengirim saran.');
            }

            toast.success('Terima kasih! Saran Anda akan kami tinjau.', { id: toastId });
            navigate('/'); // Arahkan kembali ke halaman utama

        } catch (error) {
            toast.error(error.message, { id: toastId });
        }
    };
    
    // Jika pengguna belum login, tampilkan pesan
    if (!user) {
        return (
            <div className="container mx-auto p-8 text-center">
                <h1 className="text-2xl font-bold">Akses Ditolak</h1>
                <p className="my-4">Anda harus login untuk bisa menyarankan tempat makan baru.</p>
                <Link to="/login" className="px-6 py-2 bg-orange-500 text-white rounded-full font-semibold hover:bg-orange-600">
                    Login di Sini
                </Link>
            </div>
        )
    }

    return (
        <div className="container mx-auto p-8 max-w-2xl">
            <Link to="/" className="text-orange-600 hover:underline mb-6 inline-block">
                &larr; Kembali ke Halaman Utama
            </Link>
            <h1 className="text-4xl font-bold mb-6">Sarankan Tempat Makan Baru</h1>
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md">
                <div className="mb-4">
                    <label htmlFor="name" className="block font-semibold mb-1">Nama Restoran</label>
                    <input type="text" id="name" name="name" onChange={handleChange} className="w-full p-2 border rounded" required />
                </div>
                <div className="mb-4">
                    <label htmlFor="location" className="block font-semibold mb-1">Lokasi</label>
                    <input type="text" id="location" name="location" onChange={handleChange} className="w-full p-2 border rounded" required />
                </div>
                <div className="mb-4">
                    <label htmlFor="category" className="block font-semibold mb-1">Kategori</label>
                    <input type="text" id="category" name="category" onChange={handleChange} className="w-full p-2 border rounded" required />
                </div>
                <div className="mb-4">
                    <label htmlFor="description" className="block font-semibold mb-1">Deskripsi</label>
                    <textarea id="description" name="description" rows="4" onChange={handleChange} className="w-full p-2 border rounded" required></textarea>
                </div>
                <button type="submit" className="px-6 py-2 bg-orange-500 text-white rounded-full font-semibold hover:bg-orange-600">
                    Kirim Saran
                </button>
            </form>
        </div>
    );
}

export default SuggestPage;