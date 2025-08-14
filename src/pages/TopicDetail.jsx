// File: src/pages/TopicDetail.jsx

import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom'; // 1. Import useNavigate
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';

// Komponen Skeleton khusus untuk halaman detail topik
function TopicSkeletonLoader() {
  return (
    <div className="container mx-auto p-4 md:p-8 max-w-3xl animate-pulse">
      <div className="bg-gray-200 h-10 w-48 rounded-full mb-6"></div>
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <div className="bg-gray-200 h-10 w-3/4 rounded mb-2"></div>
        <div className="bg-gray-200 h-4 w-1/2 rounded"></div>
      </div>
      <div className="bg-gray-200 h-8 w-1/3 rounded mb-4"></div>
      <div className="space-y-4">
        <div className="bg-white p-4 rounded-lg shadow h-24"></div>
        <div className="bg-white p-4 rounded-lg shadow h-24"></div>
      </div>
    </div>
  );
}

function TopicDetail() {
  const { id } = useParams();
  const { user, token } = useAuth();
  const navigate = useNavigate(); // 2. Inisialisasi hook navigate
  const [topic, setTopic] = useState(null);
  const [loading, setLoading] = useState(true);
  const [newComment, setNewComment] = useState('');

  const fetchTopicDetails = () => {
    setLoading(true);
    fetch(`http://127.0.0.1:8000/api/topics/${id}`)
      .then(response => response.json())
      .then(data => {
        setTopic(data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Error fetching topic details:", error);
        setLoading(false);
      });
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchTopicDetails();
  }, [id]);

  const handleCommentSubmit = (event) => {
    event.preventDefault();
    if (newComment.trim() === '' || !token) return;

    const formData = new FormData();
    formData.append('body', newComment);
    formData.append('topic_id', id);

    fetch('http://127.0.0.1:8000/api/comments', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: formData,
    })
    .then(response => response.json())
    .then(newCommentData => {
      setTopic(prevTopic => ({
        ...prevTopic,
        comments: [...prevTopic.comments, newCommentData] 
      }));
      setNewComment('');
    })
    .catch(error => console.error("Error posting comment:", error));
  };

  if (loading) return <TopicSkeletonLoader />;
  if (!topic) return <div className="container mx-auto p-8 text-center">Topik tidak ditemukan.</div>;

  return (
    <div className="container mx-auto p-4 md:p-8 max-w-3xl">
      {/* --- PERUBAHAN DI SINI --- */}
      <button 
        onClick={() => navigate(-1)} 
        className="inline-flex items-center gap-2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold px-4 py-2 rounded-full mb-6 transition"
      >
        <i className="fas fa-arrow-left"></i>
        Kembali
      </button>

      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h1 className="text-3xl font-bold mb-2">{topic.title}</h1>
        <p className="text-sm text-gray-500">Dibuat oleh: <strong>{topic.user.name}</strong></p>
      </div>

      {user && (
        <form onSubmit={handleCommentSubmit} className="bg-white p-4 rounded-lg shadow-md mb-8">
          <h3 className="font-bold mb-2">Tulis Balasan Anda</h3>
          <textarea
            className="w-full p-3 border rounded-lg"
            rows="3"
            placeholder="Ketik komentar Anda..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
          ></textarea>
          <div className="text-right mt-2">
            <button type="submit" className="px-6 py-2 bg-orange-500 text-white rounded-full font-semibold hover:bg-orange-600">
              Kirim Balasan
            </button>
          </div>
        </form>
      )}

      <h2 className="text-2xl font-bold mb-4">Balasan ({topic.comments.length})</h2>
      <div className="space-y-4">
        {topic.comments.map(comment => (
          <div key={comment.id} className="bg-white p-4 rounded-lg shadow">
            <div className="flex items-center mb-2">
              <img src={`https://placehold.co/40x40?text=${comment.user.name.charAt(0)}`} alt="Profil" className="w-10 h-10 rounded-full" />
              <div className="ml-3">
                <h4 className="font-bold">{comment.user.name}</h4>
                <p className="text-xs text-gray-500">{new Date(comment.created_at).toLocaleString('id-ID')}</p>
              </div>
            </div>
            <p>{comment.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TopicDetail;
