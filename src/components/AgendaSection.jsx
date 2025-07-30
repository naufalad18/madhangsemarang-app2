import React from 'react';

function AgendaSection() {
  // Data contoh untuk agenda
  const events = [
    { day: '28', month: 'JUL', title: 'Bazar Jajanan Pasar & Kopi', location: 'Kota Lama' },
    { day: '05', month: 'AGU', title: 'Festival Makanan Pedas Semarang', location: 'Stadion Diponegoro' },
  ];

  return (
    <section id="events" className="bg-gray-100 py-12">
      <div className="container mx-auto p-4">
        <h2 className="text-3xl font-bold mb-6 text-center">Agenda Kuliner</h2>
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">

          {events.map((event, index) => (
            <div key={index} className="bg-white p-4 rounded-lg shadow flex items-center">
              <div className="bg-orange-100 text-orange-700 p-4 rounded-lg text-center mr-4 w-24">
                <div className="text-3xl font-bold">{event.day}</div>
                <div className="font-semibold">{event.month}</div>
              </div>
              <div>
                <h3 className="font-bold">{event.title}</h3>
                <p className="text-sm text-gray-600">
                  <i className="fas fa-map-marker-alt mr-1"></i> 
                  {event.location}
                </p>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default AgendaSection;