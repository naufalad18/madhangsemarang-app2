import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'; // Import Link
import ForumTopicItem from './ForumTopicItem';
import { useAuth } from '../contexts/AuthContext'; // 1. Import useAuth

function ForumSection() {
  const [topics, setTopics] = useState([]);
  const [newTopicText, setNewTopicText] = useState('');
  const { user, token } = useAuth(); // 2. Ambil data user dan token dari context

  const fetchTopics = () => {
    // API untuk mengambil topik tidak perlu token (publik)
    fetch('http://127.0.0.1:8000/api/topics')
      .then(response => response.json())
      .then(data => setTopics(data))
      .catch(error => console.error("Error fetching topics:", error));
  };

  useEffect(() => {
    fetchTopics();
  }, []);

  const handleTopicSubmit = () => {
    if (newTopicText.trim() === '' || !token) return; // Jangan kirim jika tidak ada token

    const formData = new FormData();
    formData.append('title', newTopicText);

    // 3. Tambahkan 'Authorization' header saat mengirim data
    fetch('http://127.0.0.1:8000/api/topics', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`, // Sertakan token di sini
      },
      body: formData,
    })
    .then(response => {
        if (response.ok) {
            fetchTopics(); 
            setNewTopicText('');
        } else {
            alert('Gagal memposting topik. Silakan coba lagi.');
        }
    })
    .catch(error => console.error("Error posting topic:", error));
  };

  return (
    <section id="forum" className="container mx-auto py-12 p-4">
      <h2 className="text-3xl font-bold mb-6 text-center">Ruang Makan Warga</h2>
      
      {/* 4. Tampilkan form HANYA jika user sudah login */}
      {user ? (
        <div className="bg-white rounded-lg shadow-md p-4 mb-8 max-w-2xl mx-auto">
          <h3 className="font-bold mb-2">Punya Pertanyaan atau Info Baru, {user.name}?</h3>
          <textarea 
            className="w-full p-3 border rounded-lg" 
            rows="3" 
            placeholder="Tulis topik diskusi Anda di sini..."
            value={newTopicText}
            onChange={(e) => setNewTopicText(e.target.value)}
          ></textarea>
          <div className="text-right mt-2">
            <button 
              onClick={handleTopicSubmit}
              className="px-6 py-2 bg-orange-500 text-white rounded-full font-semibold hover:bg-orange-600"
            >
              Posting Topik
            </button>
          </div>
        </div>
      ) : (
        // Tampilkan pesan ini jika user belum login
        <div className="bg-gray-100 text-center p-6 rounded-lg mb-8 max-w-2xl mx-auto">
            <p>Anda harus login untuk memulai diskusi.</p>
            <Link to="/login" className="mt-2 inline-block px-6 py-2 bg-orange-500 text-white rounded-full font-semibold hover:bg-orange-600">
                Login di Sini
            </Link>
        </div>
      )}

      <div className="space-y-4 max-w-2xl mx-auto">
        {topics.map((topic) => (
          <ForumTopicItem 
            key={topic.id}
            id={topic.id} // <-- Pastikan baris ini ada
            avatar={'https://placehold.co/40x40?text=U'}
            name={topic.user ? topic.user.name : 'User'} // Ambil nama asli jika ada
            time={new Date(topic.created_at).toLocaleString('id-ID')}
            title={topic.title}
            replyCount={topic.comments ? topic.comments.length : 0} // Ambil jumlah komentar
          />
        ))}
      </div>
    </section>
  );
}

export default ForumSection;