import React, { useState } from "react";
import { Link } from "react-router-dom";

const sportsData = [
  {
    id: 1,
    name: "Basketball",
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=800&q=80",
    description: "Full-sized indoor basketball court with professional hardwood flooring, adjustable hoops, electronic scoreboards, and stadium seating for up to 200 spectators.",
    price: "₱300",
    duration: "per hour",
    capacity: "10-20 players",
    features: ["Hardwood flooring", "Electronic scoreboard", "Adjustable hoops", "Locker rooms", "Parking", "Air conditioning"],
    schedule: "6:00 AM - 10:00 PM",
  },
  {
    id: 2,
    name: "Volleyball",
    image: "https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?auto=format&fit=crop&w=800&q=80",
    description: "Indoor volleyball court with international standard dimensions, professional nets, and excellent lighting. Also available as a beach volleyball court.",
    price: "₱250",
    duration: "per hour",
    capacity: "12-24 players",
    features: ["Professional nets", "Beach volleyball option", "Score system", "Locker rooms", "Parking", "Air conditioning"],
    schedule: "6:00 AM - 10:00 PM",
  },
  {
    id: 3,
    name: "Badminton",
    image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=800&q=80",
    description: "Air-conditioned badminton courts with professional-grade matting, tournament-standard lighting, and wall padding for optimal gameplay.",
    price: "₱200",
    duration: "per hour",
    capacity: "2-4 players per court",
    features: ["Professional matting", "Tournament lighting", "Wall padding", "Racket rental", "Shuttlecock supply", "Air conditioning"],
    schedule: "6:00 AM - 10:00 PM",
  },
  {
    id: 4,
    name: "Table Tennis",
    image: "https://images.unsplash.com/photo-1534158914592-062992fbe900?auto=format&fit=crop&w=800&q=80",
    description: "Professional table tennis area with international standard ITTF-approved tables, barriers, and excellent lighting conditions.",
    price: "₱150",
    duration: "per hour",
    capacity: "2-4 players",
    features: ["ITTF tables", "Professional barriers", "Paddle rental", "Ball supply", "Air conditioning", "Coaching available"],
    schedule: "6:00 AM - 10:00 PM",
  },
  {
    id: 5,
    name: "Futsal",
    image: "https://images.unsplash.com/photo-1577223625816-7546f13df25d?auto=format&fit=crop&w=800&q=80",
    description: "Indoor futsal court with high-quality artificial turf, professional goals, and surrounding netting for uninterrupted play.",
    price: "₱350",
    duration: "per hour",
    capacity: "10-14 players",
    features: ["Artificial turf", "Professional goals", "Surrounding netting", "Locker rooms", "Parking", "Air conditioning"],
    schedule: "6:00 AM - 10:00 PM",
  },
  {
    id: 6,
    name: "Swimming",
    image: "https://images.unsplash.com/photo-1576610616656-d3aa5d1f4524?auto=format&fit=crop&w=800&q=80",
    description: "Olympic-sized swimming pool with 8 lanes, diving boards, heated water, and dedicated lanes for lap swimming and training.",
    price: "₱150",
    duration: "per hour",
    capacity: "Up to 30 swimmers",
    features: ["Olympic size", "8 lanes", "Diving boards", "Heated water", "Lap swimming", "Swimming lessons"],
    schedule: "6:00 AM - 8:00 PM",
  },
  {
    id: 7,
    name: "Fitness Gym",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80",
    description: "Fully equipped fitness center with state-of-the-art cardio machines, free weights, resistance training equipment, and dedicated stretching area.",
    price: "₱100",
    duration: "per session",
    capacity: "Up to 50 people",
    features: ["Cardio machines", "Free weights", "Resistance training", "Stretching area", "Personal trainers", "Air conditioning"],
    schedule: "5:00 AM - 10:00 PM",
  },
  {
    id: 8,
    name: "Dance Studio",
    image: "https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&w=800&q=80",
    description: "Spacious dance studio with mirrored walls, ballet barres, sprung flooring, and premium sound system for各类 dance classes and events.",
    price: "₱200",
    duration: "per hour",
    capacity: "Up to 30 people",
    features: ["Mirrored walls", "Ballet barres", "Sprung flooring", "Sound system", "Air conditioning", "Changing rooms"],
    schedule: "6:00 AM - 9:00 PM",
  },
];

const Sports = () => {
  const [selectedSport, setSelectedSport] = useState(null);
  const [filter, setFilter] = useState("All");

  const categories = ["All", ...new Set(sportsData.map((s) => s.name))];

  const filteredSports =
    filter === "All"
      ? sportsData
      : sportsData.filter((s) => s.name === filter);

  return (
    <div className="pt-20 bg-gray-50 min-h-screen">
      {/* Header */}
      <section className="bg-primary py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
            Sports Facilities
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Explore our world-class facilities. Each venue is professionally
            maintained for the best playing experience.
          </p>
        </div>
      </section>

      {/* Filter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap gap-3 justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full font-medium text-sm transition-all ${
                filter === cat
                  ? "bg-secondary text-white shadow-lg"
                  : "bg-white text-gray-600 hover:bg-gray-100 shadow"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Sports Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredSports.map((sport) => (
            <div
              key={sport.id}
              className="card"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={sport.image}
                  alt={sport.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                  <h3 className="text-white font-heading font-bold text-2xl">{sport.name}</h3>
                  <span className="bg-secondary text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {sport.price}/{sport.duration}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {sport.description.substring(0, 120)}...
                </p>

                <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4 pb-4 border-b">
                  <span><i className="fas fa-users mr-1"></i> {sport.capacity}</span>
                  <span><i className="fas fa-clock mr-1"></i> {sport.schedule}</span>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {sport.features.slice(0, 4).map((f) => (
                    <span key={f} className="bg-gray-100 text-gray-600 text-xs px-2.5 py-1 rounded-full">
                      {f}
                    </span>
                  ))}
                </div>

                <div className="flex space-x-3">
                  <button
                    onClick={() => setSelectedSport(selectedSport === sport.id ? null : sport.id)}
                    className="btn-outline flex-1 text-center text-sm"
                  >
                    <i className="fas fa-info-circle mr-1"></i>
                    Details
                  </button>
                  <Link
                    to={`/reservation?sport=${sport.name.toLowerCase()}`}
                    className="btn-primary flex-1 text-center text-sm"
                  >
                    <i className="fas fa-calendar-check mr-1"></i>
                    Book
                  </Link>
                </div>

                {/* Expanded Details */}
                {selectedSport === sport.id && (
                  <div className="mt-4 pt-4 border-t animate-slide-up">
                    <h4 className="font-bold text-primary mb-2">Full Description</h4>
                    <p className="text-gray-600 text-sm mb-3">{sport.description}</p>
                    <h4 className="font-bold text-primary mb-2">All Features</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {sport.features.map((f) => (
                        <span key={f} className="flex items-center text-sm text-gray-600">
                          <i className="fas fa-check text-green-500 mr-2 text-xs"></i>
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {filteredSports.length === 0 && (
          <div className="text-center py-20">
            <i className="fas fa-search text-5xl text-gray-300 mb-4"></i>
            <p className="text-gray-500 text-lg">No facilities found.</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Sports;
