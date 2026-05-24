import React from "react";
import { Link } from "react-router-dom";

const sports = [
  {
    name: "Basketball",
    icon: "fa-basketball-ball",
    description: "Full-sized indoor court with professional flooring, adjustable hoops, and scoreboards.",
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=600&q=80",
    price: "₱300/hr",
    capacity: "10-20 players",
  },
  {
    name: "Volleyball",
    icon: "fa-volleyball-ball",
    description: "Indoor and beach volleyball courts with official nets and professional lighting.",
    image: "https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?auto=format&fit=crop&w=600&q=80",
    price: "₱250/hr",
    capacity: "12-24 players",
  },
  {
    name: "Badminton",
    icon: "fa-table-tennis",
    description: "Air-conditioned badminton courts with professional lighting and flooring.",
    image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=600&q=80",
    price: "₱200/hr",
    capacity: "2-4 players",
  },
  {
    name: "Table Tennis",
    icon: "fa-table-tennis",
    description: "Professional table tennis area with international standard tables.",
    image: "https://images.unsplash.com/photo-1534158914592-062992fbe900?auto=format&fit=crop&w=600&q=80",
    price: "₱150/hr",
    capacity: "2-4 players",
  },
  {
    name: "Futsal",
    icon: "fa-futbol",
    description: "Indoor futsal court with artificial turf and professional goals.",
    image: "https://images.unsplash.com/photo-1577223625816-7546f13df25d?auto=format&fit=crop&w=600&q=80",
    price: "₱350/hr",
    capacity: "10-14 players",
  },
  {
    name: "Swimming",
    icon: "fa-swimmer",
    description: "Olympic-sized pool with lane dividers, diving boards, and heated water.",
    image: "https://images.unsplash.com/photo-1576610616656-d3aa5d1f4524?auto=format&fit=crop&w=600&q=80",
    price: "₱150/hr",
    capacity: "Up to 30 swimmers",
  },
];

const SportsGrid = () => {
  return (
    <section className="py-20 bg-white" id="sports">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider">
            Our Facilities
          </span>
          <h2 className="section-title">Sports & Amenities</h2>
          <p className="section-subtitle">
            Choose from our wide range of world-class sports facilities available
            for booking.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sports.map((sport) => (
            <div key={sport.name} className="card group">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={sport.image}
                  alt={sport.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/70 to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <span className="text-white font-heading font-bold text-xl">
                    {sport.name}
                  </span>
                </div>
                <div className="absolute top-4 right-4 bg-secondary text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {sport.price}
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {sport.description}
                </p>
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <span>
                    <i className="fas fa-users mr-1"></i> {sport.capacity}
                  </span>
                  <span>
                    <i className="fas fa-star text-yellow-400 mr-1"></i> 4.9
                  </span>
                </div>
                <Link
                  to={`/reservation?sport=${sport.name.toLowerCase()}`}
                  className="btn-primary w-full text-center block text-sm"
                >
                  <i className="fas fa-calendar-check mr-2"></i>
                  Book Now
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SportsGrid;
