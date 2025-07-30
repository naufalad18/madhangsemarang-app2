import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
// Kita tidak mengimpor toast lagi untuk sementara

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(''); // State untuk menampilkan error di dalam form
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = (event) => {
    event.preventDefault();
    setError(''); // Selalu bersihkan error lama saat submit
    setIsSubmitting(true);

    const formData = new FormData();
    formData.append('email', email);
    formData.append('password', password);

    fetch('http://127.0.0.1:8000/api/login', {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: formData,
    })
    .then(response => {
      return response.json().then(data => ({ 
        ok: response.ok, 
        data 
      }));
    })
    .then(({ ok, data }) => {
      if (ok) {
        // Jika SUKSES, langsung login dan navigasi
        login(data.user, data.access_token);
        navigate('/');
      } else {
        // Jika GAGAL, atur pesan error untuk ditampilkan di form
        setError(data.message || 'Email atau password salah.');
      }
    })
    .catch(error => {
      setError('Gagal terhubung ke server.');
      console.error('Fetch Error:', error);
    })
    .finally(() => {
      setIsSubmitting(false);
    });
  };

  return (
    <div className="container mx-auto p-8 flex justify-center">
      <div className="w-full max-w-md">
        <h1 className="text-4xl font-bold text-center mb-6">Login</h1>
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md">
          
          {/* Bagian ini akan menampilkan error dari state */}
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          <div className="mb-4">
            <label className="block text-gray-700 mb-2" htmlFor="email">
              Alamat Email
            </label>
            <input 
              type="email" id="email" className="w-full p-3 border rounded-lg"
              value={email} onChange={(e) => setEmail(e.target.value)} required 
            />
          </div>
          <div className="mb-6">
            <label className="block text-gray-700 mb-2" htmlFor="password">
              Password
            </label>
            <input 
              type="password" id="password" className="w-full p-3 border rounded-lg"
              value={password} onChange={(e) => setPassword(e.target.value)} required 
            />
          </div>
          <button 
            type="submit" 
            className="w-full bg-orange-500 text-white p-3 rounded-full font-semibold hover:bg-orange-600 disabled:bg-gray-400"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Memproses...' : 'Masuk'}
          </button>
          <p className="text-center text-sm text-gray-600 mt-4">
            Belum punya akun? <Link to="/register" className="text-orange-600 hover:underline">Daftar di sini</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;