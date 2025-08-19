import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';

function SuggestEventPage() {
    const { user, token } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        location: '',
        event_date: '',
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        
        const toastId = toast.loading('Mengirim saran agenda Anda...');

        try {
            const response = await fetch('http://127.0.0.1:8000/api/events/suggest', {
                method: 'POST',
                headers: {
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Gagal mengirim saran agenda.');
            }

            toast.success('Terima kasih! Saran agenda Anda akan kami tinjau.', { id: toastId });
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
                <p className="my-4">Anda harus login untuk bisa menyarankan agenda baru.</p>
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
            <h1 className="text-4xl font-bold mb-6">Sarankan Agenda Kuliner Baru</h1>
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md">
                <div className="mb-4">
                    <label htmlFor="title" className="block font-semibold mb-1">Judul Agenda</label>
                    <input type="text" id="title" name="title" value={formData.title} onChange={handleChange} className="w-full p-2 border rounded" required />
                </div>
                 <div className="mb-4">
                    <label htmlFor="event_date" className="block font-semibold mb-1">Tanggal Acara</label>
                    <input type="date" id="event_date" name="event_date" value={formData.event_date} onChange={handleChange} className="w-full p-2 border rounded" required />
                </div>
                <div className="mb-4">
                    <label htmlFor="location" className="block font-semibold mb-1">Lokasi</label>
                    <input type="text" id="location" name="location" value={formData.location} onChange={handleChange} className="w-full p-2 border rounded" placeholder="Contoh: Simpang Lima, Kota Lama" required />
                </div>
                <div className="mb-4">
                    <label htmlFor="description" className="block font-semibold mb-1">Deskripsi Singkat</label>
                    <textarea id="description" name="description" rows="4" value={formData.description} onChange={handleChange} className="w-full p-2 border rounded" required></textarea>
                </div>
                <button type="submit" className="px-6 py-2 bg-orange-500 text-white rounded-full font-semibold hover:bg-orange-600">
                    Kirim Saran Agenda
                </button>
            </form>
        </div>
    );
}

export default SuggestEventPage;
