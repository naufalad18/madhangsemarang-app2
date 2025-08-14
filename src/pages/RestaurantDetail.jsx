import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';
import SkeletonLoader from '../components/SkeletonLoader';

function RestaurantDetail() {
  const { id } = useParams();
  const { user, token } = useAuth();
  const navigate = useNavigate();
  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchRestaurantDetails = () => {
    setLoading(true);
    fetch(`http://127.0.0.1:8000/api/restaurants/${id}`)
      .then(response => {
        if (!response.ok) throw new Error('Restaurant not found');
        return response.json();
      })
      .then(data => {
        setRestaurant(data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Error fetching restaurant:", error);
        setRestaurant(null);
        setLoading(false);
      });
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchRestaurantDetails();
  }, [id]);

  const handleReviewSubmit = (event) => {
    event.preventDefault();
    if (comment.trim() === '' || !token) return;
    setIsSubmitting(true);

    const formData = new FormData();
    formData.append('restaurant_id', id);
    formData.append('rating', rating);
    formData.append('comment', comment);

    const toastId = toast.loading('Mengirim ulasan...');

    fetch('http://127.0.0.1:8000/api/reviews', {
      method: 'POST',
      headers: { 'Accept': 'application/json', 'Authorization': `Bearer ${token}` },
      body: formData,
    })
    .then(response => {
      if (response.ok) {
        toast.success('Ulasan berhasil dikirim!', { id: toastId });
        fetchRestaurantDetails();
        setComment('');
        setRating(5);
      } else {
        toast.error('Gagal mengirim ulasan.', { id: toastId });
      }
    })
    .finally(() => {
        setIsSubmitting(false);
    });
  };

  const handleDelete = () => {
    if (!window.confirm('Apakah Anda yakin ingin menghapus restoran ini?')) return;
    fetch(`http://127.0.0.1:8000/api/restaurants/delete/${restaurant.id}`, {
      method: 'POST',
      headers: { 'Accept': 'application/json', 'Authorization': `Bearer ${token}` },
    }).then(response => {
      if (response.ok) {
        toast.success('Restoran berhasil dihapus!');
        navigate('/');
      } else {
        toast.error('Gagal menghapus restoran.');
      }
    });
  };

  if (loading) return <SkeletonLoader />;
  if (!restaurant) return <div className="container mx-auto p-8 text-center"><h1>404</h1><p>Restoran tidak ditemukan.</p><Link to="/" className="text-orange-600">Kembali ke Beranda</Link></div>;

  const imageUrl = restaurant.image_url 
    ? `http://127.0.0.1:8000/storage/${restaurant.image_url}` 
    : 'https://placehold.co/1200x600';

  return (
    <div className="container mx-auto p-4 md:p-8">
      <button 
        onClick={() => navigate(-1)} 
        className="inline-flex items-center gap-2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold px-4 py-2 rounded-full mb-6 transition"
      >
        <i className="fas fa-arrow-left"></i>
        Kembali
      </button>
      
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-4xl font-bold">{restaurant.name}</h1>
              <p className="text-lg text-gray-600 mb-2">{restaurant.location} - <span className="font-semibold">{restaurant.category}</span></p>
            </div>
            {user && user.is_admin === 1 && (
              <div className="flex gap-2">
                <Link to={`/admin/restoran/edit/${restaurant.id}`} className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600">
                  <i className="fas fa-pencil-alt"></i> Edit
                </Link>
                <button onClick={handleDelete} className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600">
                  <i className="fas fa-trash"></i> Hapus
                </button>
              </div>
            )}
          </div>
          <img src={imageUrl} alt={restaurant.name} className="w-full h-64 object-cover rounded-lg shadow-lg my-4" />
          <p className="mt-4">{restaurant.description}</p>
          
          <div className="border-t mt-6 pt-4">
              <h3 className="font-bold text-lg mb-2">Informasi Detail</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  {restaurant.operating_hours && <div><strong>Jam Buka:</strong> {restaurant.operating_hours}</div>}
                  {restaurant.price_range && <div><strong>Rentang Harga:</strong> {restaurant.price_range}</div>}
                  {restaurant.contact_number && <div><strong>Kontak:</strong> {restaurant.contact_number}</div>}
                  {restaurant.website_url && <div><strong>Website/Sosmed:</strong> <a href={restaurant.website_url} target="_blank" rel="noopener noreferrer" className="text-orange-600 hover:underline">{restaurant.website_url}</a></div>}
              </div>
          </div>
      </div>

      {user && (
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <h2 className="text-2xl font-bold mb-4">Tulis Ulasan Anda</h2>
          <form onSubmit={handleReviewSubmit}>
            <div className="mb-4">
              <label htmlFor="rating" className="block font-semibold mb-1">Rating (1-5)</label>
              <input type="number" id="rating" min="1" max="5" value={rating} onChange={e => setRating(e.target.value)} className="w-full p-2 border rounded" required/>
            </div>
            <div className="mb-4">
              <label htmlFor="comment" className="block font-semibold mb-1">Komentar Anda</label>
              <textarea id="comment" rows="4" value={comment} onChange={e => setComment(e.target.value)} className="w-full p-2 border rounded" required></textarea>
            </div>
            <button type="submit" className="px-6 py-2 bg-orange-500 text-white rounded-full font-semibold hover:bg-orange-600" disabled={isSubmitting}>
              {isSubmitting ? 'Mengirim...' : 'Kirim Ulasan'}
            </button>
          </form>
        </div>
      )}

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4">Ulasan ({restaurant.reviews.length})</h2>
        <div className="space-y-4">
          {restaurant.reviews && restaurant.reviews.map(review => (
            <div key={review.id} className="border-b pb-4">
              <div className="flex items-center mb-1">
                <span className="font-bold">{review.user.name}</span>
                <span className="text-yellow-400 ml-4">{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</span>
              </div>
              <p className="text-gray-700">{review.comment}</p>
              <p className="text-xs text-gray-500 mt-1">{new Date(review.created_at).toLocaleDateString('id-ID')}</p>
            </div>
          ))}
          {(!restaurant.reviews || restaurant.reviews.length === 0) && <p>Belum ada ulasan untuk tempat ini.</p>}
        </div>
      </div>

    </div>
  );
}

export default RestaurantDetail;
