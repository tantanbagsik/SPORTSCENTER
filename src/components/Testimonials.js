import React from "react";

const testimonials = [
  {
    name: "Juan dela Cruz",
    role: "Regular Member",
    avatar: "JD",
    color: "bg-primary",
    text: "The best sports facility in Navotas! The courts are well-maintained and the staff is very professional. I bring my whole team here every week.",
    rating: 5,
  },
  {
    name: "Maria Santos",
    role: "Badminton Enthusiast",
    avatar: "MS",
    color: "bg-secondary",
    text: "I love the badminton courts! They're air-conditioned with excellent lighting. The online booking system makes it so convenient to reserve.",
    rating: 5,
  },
  {
    name: "Coach Robert",
    role: "Basketball Coach",
    avatar: "CR",
    color: "bg-accent",
    text: "As a coach, I appreciate the quality of the facilities. The basketball court is professional-grade and my players love training here.",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider">
            Testimonials
          </span>
          <h2 className="section-title">What Our Members Say</h2>
          <p className="section-subtitle">
            Hear from our community of athletes and sports enthusiasts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div key={t.name} className="card p-8 relative">
              {/* Quote icon */}
              <div className="absolute top-6 right-6 text-gray-100">
                <i className="fas fa-quote-right text-5xl"></i>
              </div>

              {/* Stars */}
              <div className="flex mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <i key={i} className="fas fa-star text-yellow-400 mr-1"></i>
                ))}
              </div>

              <p className="text-gray-600 leading-relaxed mb-6 relative z-10">
                "{t.text}"
              </p>

              <div className="flex items-center space-x-3">
                <div
                  className={`w-12 h-12 ${t.color} rounded-full flex items-center justify-center`}
                >
                  <span className="text-white font-bold text-sm">{t.avatar}</span>
                </div>
                <div>
                  <h4 className="font-bold text-primary">{t.name}</h4>
                  <span className="text-gray-500 text-sm">{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
