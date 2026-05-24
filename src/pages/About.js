import React from "react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
            About 3D&S Sports Center
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Empowering athletes and promoting an active lifestyle in Navotas
            since 2019.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-secondary font-semibold text-sm uppercase tracking-wider">
                Our Story
              </span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mt-2 mb-6">
                Building a Community Through Sports
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  3D&S Sports Center was founded in 2019 with a simple mission: to
                  provide world-class sports facilities to the community of Navotas
                  and beyond. What started as a single basketball court has grown
                  into a comprehensive sports complex serving thousands of athletes
                  every month.
                </p>
                <p>
                  Our facility features professional-grade courts for basketball,
                  volleyball, badminton, table tennis, futsal, and swimming. We also
                  house a fully equipped fitness center and a dance studio. Every
                  venue is maintained to the highest standards to ensure the best
                  possible experience for our members.
                </p>
                <p>
                  We believe that sports have the power to transform lives. Through
                  our programs and facilities, we aim to foster discipline,
                  teamwork, and a healthy lifestyle among our members.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 mt-8">
                <div className="bg-gray-50 rounded-lg p-4 text-center flex-1 min-w-[120px]">
                  <div className="text-3xl font-heading font-bold text-secondary">5+</div>
                  <div className="text-gray-600 text-sm">Years of Service</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 text-center flex-1 min-w-[120px]">
                  <div className="text-3xl font-heading font-bold text-secondary">10k+</div>
                  <div className="text-gray-600 text-sm">Happy Members</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 text-center flex-1 min-w-[120px]">
                  <div className="text-3xl font-heading font-bold text-secondary">8</div>
                  <div className="text-gray-600 text-sm">Sports Venues</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 text-center flex-1 min-w-[120px]">
                  <div className="text-3xl font-heading font-bold text-secondary">15+</div>
                  <div className="text-gray-600 text-sm">Professional Coaches</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80"
                alt="Sports Center"
                className="rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-secondary text-white p-6 rounded-xl shadow-lg hidden md:block">
                <div className="text-3xl font-heading font-bold">4.9</div>
                <div className="text-sm">Average Rating</div>
                <div className="flex mt-1">
                  {[...Array(5)].map((_, i) => (
                    <i key={i} className="fas fa-star text-yellow-300 text-sm"></i>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="card p-10">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                <i className="fas fa-bullseye text-blue-600 text-2xl"></i>
              </div>
              <h3 className="text-2xl font-heading font-bold text-primary mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To provide accessible, high-quality sports facilities that promote
                physical fitness, athletic excellence, and community bonding. We
                strive to create an environment where every individual can pursue
                their athletic goals.
              </p>
            </div>
            <div className="card p-10">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mb-6">
                <i className="fas fa-eye text-purple-600 text-2xl"></i>
              </div>
              <h3 className="text-2xl font-heading font-bold text-primary mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To be the leading sports center in Navotas and the premier
                destination for athletes in Metro Manila. We envision a community
                where sports and fitness are integral parts of daily life.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-secondary font-semibold text-sm uppercase tracking-wider">
              Our Team
            </span>
            <h2 className="section-title">Meet Our Leadership</h2>
            <p className="section-subtitle">
              Dedicated professionals committed to your sports experience.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                name: "Dante Santos",
                role: "Founder & CEO",
                image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
              },
              {
                name: "Maria Reyes",
                role: "Operations Manager",
                image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
              },
              {
                name: "Coach Robert",
                role: "Head Coach",
                image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80",
              },
              {
                name: "Anna Cruz",
                role: "Member Relations",
                image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80",
              },
            ].map((member) => (
              <div key={member.name} className="card group text-center p-6">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                  />
                </div>
                <h3 className="font-bold text-primary text-lg">{member.name}</h3>
                <p className="text-gray-500 text-sm">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-heading font-bold text-white mb-4">
            Be Part of Our Community
          </h2>
          <p className="text-white/80 mb-8">
            Join thousands of athletes who train and play at 3D&S Sports Center.
          </p>
          <Link to="/reservation" className="btn-secondary text-lg px-8 py-4">
            <i className="fas fa-calendar-check mr-2"></i>
            Book Your First Session
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;
