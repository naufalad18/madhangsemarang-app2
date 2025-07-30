import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [errors, setErrors] = useState({}); // State untuk menyimpan error validasi

  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    setErrors({}); // Reset error setiap kali submit

    // Siapkan data untuk dikirim
    const formData = new FormData();
    formData.append('name', name);
    formData.append('email', email);
    formData.append('password', password);
    formData.append('password_confirmation', passwordConfirmation);

    // Kirim data ke API Registrasi
    fetch('http://127.0.0.1:8000/api/register', {
      method: 'POST',
      headers: {
        'Accept': 'application/json', // Header penting agar Laravel merespons sebagai API
      },
      body: formData,
    })
    .then(response => response.json())
    .then(data => {
      if (data.errors) {
        // Jika ada error validasi dari Laravel
        setErrors(data.errors);
      } else {
        // Jika registrasi berhasil
        alert('Registrasi berhasil! Silakan login.');
        navigate('/login'); // Arahkan ke halaman login
      }
    })
    .catch(error => {
      console.error('Registrasi Gagal:', error);
      setErrors({ general: ['Terjadi kesalahan. Silakan coba lagi.'] });
    });
  };

  return (
    <div className="container mx-auto p-8 flex justify-center">
      <div className="w-full max-w-md">
        <h1 className="text-4xl font-bold text-center mb-6">Buat Akun Baru</h1>
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md">
          {errors.general && <p className="text-red-500 text-sm mb-2">{errors.general[0]}</p>}
          
          <div className="mb-4">
            <label className="block text-gray-700 mb-2" htmlFor="name">Nama Lengkap</label>
            <input 
              type="text" id="name" className="w-full p-3 border rounded-lg" 
              value={name} onChange={(e) => setName(e.target.value)} required 
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name[0]}</p>}
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 mb-2" htmlFor="email">Alamat Email</label>
            <input 
              type="email" id="email" className="w-full p-3 border rounded-lg" 
              value={email} onChange={(e) => setEmail(e.target.value)} required 
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email[0]}</p>}
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 mb-2" htmlFor="password">Password</label>
            <input 
              type="password" id="password" className="w-full p-3 border rounded-lg" 
              value={password} onChange={(e) => setPassword(e.target.value)} required 
            />
            {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password[0]}</p>}
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 mb-2" htmlFor="password_confirmation">Konfirmasi Password</label>
            <input 
              type="password" id="password_confirmation" className="w-full p-3 border rounded-lg" 
              value={passwordConfirmation} onChange={(e) => setPasswordConfirmation(e.target.value)} required 
            />
          </div>

          <button type="submit" className="w-full bg-orange-500 text-white p-3 rounded-full font-semibold hover:bg-orange-600">Daftar</button>
          
          <p className="text-center text-sm text-gray-600 mt-4">
            Sudah punya akun? <Link to="/login" className="text-orange-600 hover:underline">Login di sini</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default RegisterPage;