import React from "react";

const features = [
  {
    icon: "fa-basketball-ball",
    title: "Premium Courts",
    description: "Professional-grade basketball, volleyball, and badminton courts with Olympic-standard flooring.",
    color: "bg-orange-100 text-orange-600",
  },
  {
    icon: "fa-swimmer",
    title: "Swimming Pool",
    description: "Olympic-sized swimming pool with lane markings, diving boards, and dedicated training areas.",
    color: "bg-blue-100 text-blue-600",
  },
  {
    icon: "fa-dumbbell",
    title: "Fitness Center",
    description: "State-of-the-art gym equipment with free weights, machines, and dedicated cardio zone.",
    color: "bg-green-100 text-green-600",
  },
  {
    icon: "fa-users",
    title: "Professional Coaching",
    description: "Expert coaches with years of experience in various sports disciplines and training programs.",
    color: "bg-purple-100 text-purple-600",
  },
  {
    icon: "fa-shield-alt",
    title: "Safe & Clean",
    description: "Maintained with strict hygiene protocols. 24/7 security and first-aid trained staff on site.",
    color: "bg-red-100 text-red-600",
  },
  {
    icon: "fa-clock",
    title: "Flexible Schedule",
    description: "Open daily from 6 AM to 10 PM. Book online and choose time slots that fit your schedule.",
    color: "bg-yellow-100 text-yellow-600",
  },
];

const Features = () => {
  return (
    <section className="py-20 bg-gray-50" id="features">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider">
            Why Choose Us
          </span>
          <h2 className="section-title">World-Class Facilities</h2>
          <p className="section-subtitle">
            Everything you need to take your game to the next level. From
            professional courts to expert coaching.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div key={feature.title} className="card p-8 group hover:-translate-y-2">
              <div
                className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
              >
                <i className={`fas ${feature.icon} text-2xl`}></i>
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
