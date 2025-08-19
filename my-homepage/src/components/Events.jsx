import React from 'react';

const Events = () => {
  // Hardcoded event data
  const events = [
    {
      id: 1,
      name: "TechSprint 2025",
      description: "A 24-hour hackathon focusing on AI and web development.",
      date: "2025-09-15"
    },
    {
      id: 2,
      name: "Design Workshop",
      description: "Learn the fundamentals of UI/UX design and prototyping.",
      date: "2025-10-22"
    },
    {
      id: 3,
      name: "Startup Pitch Night",
      description: "Listen to pitches from innovative startups and network with entrepreneurs.",
      date: "2025-11-05"
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold text-center mb-12 text-white">Upcoming Events</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {events.map((event) => (
          <div key={event.id} className="bg-gray-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 border border-gray-700">
            <h3 className="text-xl font-bold mb-3 text-white">{event.name}</h3>
            <p className="text-gray-300 mb-4">{event.description}</p>
            <div className="flex justify-between items-center">
              <span className="bg-blue-900 text-blue-200 text-sm font-medium px-3 py-1 rounded">
                {new Date(event.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </span>
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded transition duration-300">
                Register
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Events;