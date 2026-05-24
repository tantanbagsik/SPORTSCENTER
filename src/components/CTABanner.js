import React from "react";
import { Link } from "react-router-dom";

const CTABanner = () => {
  return (
    <section className="relative py-20 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1461896836934-bd45ba8fcf9b?auto=format&fit=crop&w=1920&q=80')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary/80"></div>
      </div>

      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 right-10 w-40 h-40 bg-secondary/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-40 h-40 bg-accent/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">
          Ready to Play?
        </h2>
        <p className="text-lg text-white/80 mb-10 max-w-2xl mx-auto">
          Book your court now and experience the best sports facilities in Navotas.
          First-time members get a free trial session!
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/reservation" className="btn-secondary text-lg px-8 py-4 shadow-2xl">
            <i className="fas fa-calendar-check mr-2"></i>
            Book a Court
          </Link>
          <Link to="/contact" className="btn-outline border-white text-white hover:bg-white hover:text-primary text-lg px-8 py-4">
            <i className="fas fa-phone-alt mr-2"></i>
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CTABanner;
