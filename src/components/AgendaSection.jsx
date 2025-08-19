import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'; // 1. Import Link

function AgendaSection() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/events')
      .then(response => response.json())
      .then(data => {
        setEvents(data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Error fetching events:", error);
        setLoading(false);
      });
  }, []);

  return (
    <section id="events" className="bg-gray-100 py-12">
      <div className="container mx-auto p-4">
        <h2 className="text-3xl font-bold mb-2 text-center">Agenda Kuliner</h2>
        
        {/* --- TOMBOL BARU DITAMBAHKAN DI SINI --- */}
        <div className="text-center mb-6">
          <Link 
            to="/suggest-event"
            className="text-orange-600 hover:underline font-semibold"
          >
            Punya info agenda baru? Sarankan di sini!
          </Link>
        </div>
        
        {loading ? (
          <p className="text-center">Memuat agenda...</p>
        ) : (
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {events.length > 0 ? events.map(event => (
              <div key={event.id} className="bg-white p-4 rounded-lg shadow flex items-center">
                <div className="bg-orange-100 text-orange-700 p-4 rounded-lg text-center mr-4 w-24 flex-shrink-0">
                  <div className="text-3xl font-bold">{new Date(event.event_date).getDate()}</div>
                  <div className="font-semibold">{new Date(event.event_date).toLocaleString('id-ID', { month: 'short' }).toUpperCase()}</div>
                </div>
                <div>
                  <h3 className="font-bold">{event.title}</h3>
                  <p className="text-sm text-gray-600">
                    <i className="fas fa-map-marker-alt mr-1"></i> 
                    {event.location}
                  </p>
                </div>
              </div>
            )) : (
              <p className="text-center text-gray-500">Belum ada agenda kuliner yang akan datang.</p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export default AgendaSection;
