import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

function AdminPage() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const { token } = useAuth();

  const fetchAdminRestaurants = () => {
    setLoading(true);
    fetch('http://127.0.0.1:8000/api/admin/restaurants', {
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    })
    .then(response => {
      if (!response.ok) throw new Error('Gagal memuat data admin.');
      return response.json();
    })
    .then(data => {
      setRestaurants(data);
      setLoading(false);
    })
    .catch(error => {
      console.error("Error fetching admin data:", error);
      toast.error(error.message);
      setLoading(false);
    });
  };

  useEffect(() => {
    if (token) {
      fetchAdminRestaurants();
    }
  }, [token]);
  
  const handleApprove = (restaurantId) => {
    const toastId = toast.loading('Menyetujui...');
    fetch(`http://127.0.0.1:8000/api/admin/restaurants/${restaurantId}/approve`, {
      method: 'PATCH',
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    })
    .then(response => {
      if (response.ok) {
        toast.success('Restoran berhasil disetujui!', { id: toastId });
        fetchAdminRestaurants(); // Muat ulang data untuk memperbarui tabel
      } else {
        toast.error('Gagal menyetujui restoran.', { id: toastId });
      }
    });
  };

  if (loading) {
    return <div className="container mx-auto p-8 text-center">Loading restaurant data...</div>;
  }

  return (
    <div className="container mx-auto p-4 md:p-8">
      <Link to="/" className="text-orange-600 hover:underline mb-6 inline-block">
        &larr; Kembali ke Halaman Utama
      </Link>

      <h1 className="text-4xl font-bold mb-6">Dasbor Admin: Moderasi Restoran</h1>
      
      <div className="bg-white p-6 rounded-lg shadow-md overflow-x-auto">
        <table className="w-full text-left table-auto">
          <thead>
            <tr className="border-b">
              <th className="p-2">ID</th>
              <th className="p-2">Nama Restoran</th>
              <th className="p-2">Status</th>
              <th className="p-2">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {restaurants.map(resto => (
              <tr key={resto.id} className="border-b hover:bg-gray-50">
                <td className="p-2">{resto.id}</td>
                <td className="p-2 font-semibold">{resto.name}</td>
                <td className="p-2">
                  <span className={`px-2 py-1 text-xs rounded-full whitespace-nowrap ${resto.status === 'approved' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                    {resto.status}
                  </span>
                </td>
                <td className="p-2 flex gap-2 items-center">
                  <Link 
                    to={`/restoran/${resto.id}`}
                    className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 text-sm whitespace-nowrap"
                  >
                    Lihat Detail
                  </Link>
                  {resto.status === 'pending' && (
                    <button 
                      onClick={() => handleApprove(resto.id)}
                      className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 text-sm whitespace-nowrap"
                    >
                      Setujui
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminPage;
