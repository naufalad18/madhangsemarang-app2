import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

// --- Komponen untuk Tabel Restoran ---
function RestaurantTable({ restaurants, onApprove, loading }) {
  if (loading) {
    return <div className="p-4 text-center">Memuat data moderasi restoran...</div>;
  }
  
  return (
    <div className="bg-white p-6 rounded-lg shadow-md overflow-x-auto">
      <h2 className="text-2xl font-bold mb-4">Moderasi Restoran</h2>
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
          {restaurants.length > 0 ? restaurants.map(resto => (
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
                    onClick={() => onApprove(resto.id)}
                    className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 text-sm whitespace-nowrap"
                  >
                    Setujui
                  </button>
                )}
              </td>
            </tr>
          )) : (
             <tr>
              <td colSpan="4" className="text-center p-4 text-gray-500">Tidak ada saran restoran yang perlu dimoderasi.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

// --- Komponen untuk Manajemen Agenda ---
function EventsSection({ events, token, refreshData, loading, onApprove, onEdit, onDelete }) {
  const [formData, setFormData] = useState({ title: '', description: '', location: '', event_date: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const toastId = toast.loading('Menyimpan agenda...');
    
    try {
      const response = await fetch('http://127.0.0.1:8000/api/admin/events', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Gagal menyimpan agenda.');
      
      toast.success('Agenda berhasil disimpan!', { id: toastId });
      refreshData();
      setFormData({ title: '', description: '', location: '', event_date: '' });
    } catch (error) {
      toast.error(error.message, { id: toastId });
    }
  };

  return (
    <div className="mt-8">
      {/* Form untuk menambah agenda baru */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-2xl font-bold mb-4">Tambah Agenda Baru</h2>
        <form onSubmit={handleSubmit}>
          <div className="grid md:grid-cols-2 gap-4">
            <input type="text" name="title" value={formData.title} onChange={handleChange} placeholder="Judul Agenda" className="w-full p-2 border rounded" required />
            <input type="date" name="event_date" value={formData.event_date} onChange={handleChange} className="w-full p-2 border rounded" required />
            <input type="text" name="location" value={formData.location} onChange={handleChange} placeholder="Lokasi" className="w-full p-2 border rounded" required />
            <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Deskripsi" className="w-full p-2 border rounded md:col-span-2" required></textarea>
          </div>
          <button type="submit" className="mt-4 px-6 py-2 bg-orange-500 text-white rounded-full font-semibold hover:bg-orange-600">Simpan Agenda</button>
        </form>
      </div>

      {/* Tabel untuk menampilkan daftar agenda */}
      <div className="bg-white p-6 rounded-lg shadow-md overflow-x-auto">
        <h2 className="text-2xl font-bold mb-4">Daftar Agenda Kuliner</h2>
        {loading ? <div className="text-center p-4">Memuat data agenda...</div> : (
          <table className="w-full text-left table-auto">
            <thead>
              <tr className="border-b">
                <th className="p-2">Judul</th>
                <th className="p-2">Tanggal</th>
                <th className="p-2">Lokasi</th>
                <th className="p-2">Status</th>
                <th className="p-2">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {events.length > 0 ? events.map(event => (
                <tr key={event.id} className="border-b hover:bg-gray-50">
                  <td className="p-2 font-semibold">{event.title}</td>
                  <td className="p-2">{event.event_date}</td>
                  <td className="p-2">{event.location}</td>
                  <td className="p-2">
                    <span className={`px-2 py-1 text-xs rounded-full whitespace-nowrap ${event.status === 'approved' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                      {event.status}
                    </span>
                  </td>
                  <td className="p-2 flex gap-2 items-center">
                    {event.status === 'pending' && (
                        <button onClick={() => onApprove(event.id)} className="text-sm bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 whitespace-nowrap">
                            Setujui
                        </button>
                    )}
                    <button onClick={() => onEdit(event)} className="text-sm text-blue-500 hover:underline">Edit</button>
                    <button onClick={() => onDelete(event.id)} className="text-sm text-red-500 hover:underline">Hapus</button>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="5" className="text-center p-4 text-gray-500">Belum ada agenda.</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}


// --- Komponen Halaman Admin Utama ---
function AdminPage() {
  const [restaurants, setRestaurants] = useState([]);
  const [events, setEvents] = useState([]);
  const [loadingRestaurants, setLoadingRestaurants] = useState(true);
  const [loadingEvents, setLoadingEvents] = useState(true);
  const { token } = useAuth();
  const navigate = useNavigate();

  const fetchRestaurants = () => {
    setLoadingRestaurants(true);
    fetch('http://127.0.0.1:8000/api/admin/restaurants', { headers: { 'Authorization': `Bearer ${token}` } })
      .then(response => {
        if (!response.ok) throw new Error('Gagal memuat data restoran');
        return response.json();
      })
      .then(data => setRestaurants(data))
      .catch(error => {
        console.error("Error fetching restaurants:", error);
        toast.error('Gagal memuat data moderasi restoran.');
      })
      .finally(() => setLoadingRestaurants(false));
  };

  const fetchEvents = () => {
    setLoadingEvents(true);
    fetch('http://127.0.0.1:8000/api/admin/events', { headers: { 'Authorization': `Bearer ${token}` } })
      .then(response => {
        if (!response.ok) throw new Error('Gagal memuat data agenda');
        return response.json();
      })
      .then(data => setEvents(data))
      .catch(error => {
        console.error("Error fetching events:", error);
        toast.error('Gagal memuat data agenda kuliner.');
      })
      .finally(() => setLoadingEvents(false));
  };

  useEffect(() => {
    if (token) {
      fetchRestaurants();
      fetchEvents();
    }
  }, [token]);
  
  const handleRestoApprove = (restaurantId) => {
    const toastId = toast.loading('Menyetujui...');
    fetch(`http://127.0.0.1:8000/api/admin/restaurants/${restaurantId}/approve`, {
      method: 'PATCH',
      headers: { 'Accept': 'application/json', 'Authorization': `Bearer ${token}` },
    })
    .then(response => {
      if (response.ok) {
        toast.success('Restoran berhasil disetujui!', { id: toastId });
        fetchRestaurants();
      } else {
        toast.error('Gagal menyetujui restoran.', { id: toastId });
      }
    });
  };

  const handleEventApprove = (eventId) => {
    const toastId = toast.loading('Menyetujui agenda...');
    fetch(`http://127.0.0.1:8000/api/admin/events/${eventId}/approve`, {
      method: 'PATCH',
      headers: { 'Accept': 'application/json', 'Authorization': `Bearer ${token}` },
    }).then(res => {
      if (res.ok) {
        toast.success('Agenda berhasil disetujui!', { id: toastId });
        fetchEvents();
      } else {
        toast.error('Gagal menyetujui agenda.', { id: toastId });
      }
    });
  };

  const handleEventEdit = (event) => {
    navigate(`/admin/events/edit/${event.id}`);
  };

  const handleEventDelete = (eventId) => {
    if (!window.confirm('Apakah Anda yakin ingin menghapus agenda ini?')) return;
    
    const toastId = toast.loading('Menghapus agenda...');
    fetch(`http://127.0.0.1:8000/api/admin/events/${eventId}`, {
      method: 'DELETE',
      headers: { 'Accept': 'application/json', 'Authorization': `Bearer ${token}` },
    }).then(res => {
      if (res.ok) {
        toast.success('Agenda berhasil dihapus!', { id: toastId });
        fetchEvents();
      } else {
        toast.error('Gagal menghapus agenda.', { id: toastId });
      }
    });
  };
  
  return (
    <div className="container mx-auto p-4 md:p-8">
      <Link to="/" className="text-orange-600 hover:underline mb-6 inline-block">&larr; Kembali ke Halaman Utama</Link>
      <h1 className="text-4xl font-bold mb-6">Dasbor Admin</h1>
      
      <RestaurantTable restaurants={restaurants} onApprove={handleRestoApprove} loading={loadingRestaurants} />
      <EventsSection 
        events={events} 
        token={token} 
        refreshData={fetchEvents} 
        loading={loadingEvents} 
        onApprove={handleEventApprove}
        onEdit={handleEventEdit}
        onDelete={handleEventDelete}
      />
    </div>
  );
}

export default AdminPage;
