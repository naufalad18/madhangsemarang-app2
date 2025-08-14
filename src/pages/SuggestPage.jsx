import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';

function SuggestPage() {
    const { user, token } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '', location: '', category: '', description: '',
        operating_hours: '', price_range: '', contact_number: '', website_url: '',
    });
    // 1. State baru untuk menampung file gambar
    const [imageFile, setImageFile] = useState(null);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // 2. Fungsi khusus untuk menangani perubahan file
    const handleFileChange = (e) => {
        setImageFile(e.target.files[0]);
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        
        const submissionData = new FormData();
        for (const key in formData) {
            submissionData.append(key, formData[key]);
        }
        // 3. Tambahkan file gambar ke data yang akan dikirim
        if (imageFile) {
            submissionData.append('image', imageFile);
        }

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
                // Tangani error validasi dari Laravel
                if (response.status === 422) {
                    const firstError = Object.values(data.errors)[0][0];
                    throw new Error(firstError);
                }
                throw new Error(data.message || 'Gagal mengirim saran.');
            }

            toast.success('Terima kasih! Saran Anda akan kami tinjau.', { id: toastId });
            navigate('/');

        } catch (error) {
            toast.error(error.message, { id: toastId });
        }
    };
    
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
                {/* Kolom Wajib */}
                <h2 className="text-xl font-semibold mb-4 border-b pb-2">Informasi Utama (Wajib Diisi)</h2>
                {/* ... (input nama, lokasi, kategori, deskripsi tidak berubah) ... */}
                <div className="mb-4">
                    <label htmlFor="name" className="block font-semibold mb-1">Nama Restoran</label>
                    <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} className="w-full p-2 border rounded" required />
                </div>
                <div className="mb-4">
                    <label htmlFor="location" className="block font-semibold mb-1">Lokasi (Area)</label>
                    <input type="text" id="location" name="location" value={formData.location} onChange={handleChange} className="w-full p-2 border rounded" placeholder="Contoh: Kota Lama, Tembalang" required />
                </div>
                <div className="mb-4">
                    <label htmlFor="category" className="block font-semibold mb-1">Kategori</label>
                    <input type="text" id="category" name="category" value={formData.category} onChange={handleChange} className="w-full p-2 border rounded" placeholder="Contoh: Legendaris, Kafe, Jajanan" required />
                </div>
                <div className="mb-4">
                    <label htmlFor="description" className="block font-semibold mb-1">Deskripsi Singkat</label>
                    <textarea id="description" name="description" rows="4" value={formData.description} onChange={handleChange} className="w-full p-2 border rounded" required></textarea>
                </div>

                {/* Kolom Opsional */}
                <h2 className="text-xl font-semibold mt-8 mb-4 border-b pb-2">Informasi Tambahan (Opsional)</h2>
                {/* ... (input jam buka, harga, kontak, website tidak berubah) ... */}
                <div className="mb-4">
                    <label htmlFor="operating_hours" className="block font-semibold mb-1">Jam Buka</label>
                    <input type="text" id="operating_hours" name="operating_hours" value={formData.operating_hours} onChange={handleChange} className="w-full p-2 border rounded" placeholder="Contoh: 10:00 - 22:00"/>
                </div>
                <div className="mb-4">
                    <label htmlFor="price_range" className="block font-semibold mb-1">Rentang Harga</label>
                    <input type="text" id="price_range" name="price_range" value={formData.price_range} onChange={handleChange} className="w-full p-2 border rounded" placeholder="Contoh: Rp 25.000 - Rp 75.000"/>
                </div>
                <div className="mb-4">
                    <label htmlFor="contact_number" className="block font-semibold mb-1">Nomor Kontak</label>
                    <input type="text" id="contact_number" name="contact_number" value={formData.contact_number} onChange={handleChange} className="w-full p-2 border rounded" />
                </div>
                <div className="mb-4">
                    <label htmlFor="website_url" className="block font-semibold mb-1">Website / Media Sosial</label>
                    <input type="text" id="website_url" name="website_url" value={formData.website_url} onChange={handleChange} className="w-full p-2 border rounded" placeholder="Contoh: https://instagram.com/akunresto"/>
                </div>

                {/* --- INPUT FILE BARU --- */}
                <h2 className="text-xl font-semibold mt-8 mb-4 border-b pb-2">Foto Utama (Opsional)</h2>
                <div className="mb-4">
                    <label htmlFor="image" className="block font-semibold mb-1">Unggah Foto</label>
                    <input 
                        type="file" 
                        id="image" 
                        name="image" 
                        onChange={handleFileChange} 
                        className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-orange-50 file:text-orange-700 hover:file:bg-orange-100" 
                    />
                </div>

                <button type="submit" className="mt-4 px-6 py-2 bg-orange-500 text-white rounded-full font-semibold hover:bg-orange-600">
                    Kirim Saran
                </button>
            </form>
        </div>
    );
}

export default SuggestPage;