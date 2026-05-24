import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
                <span className="text-white font-heading font-bold text-lg">3D</span>
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-lg leading-tight">3D&S Sports</span>
                <span className="text-xs text-gray-400 leading-tight">Center Navotas</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Premier sports facility in Navotas offering world-class amenities for
              athletes of all levels. Book your court today!
            </p>
            <div className="flex space-x-3 mt-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-secondary transition-colors"
              >
                <i className="fab fa-facebook-f"></i>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-secondary transition-colors"
              >
                <i className="fab fa-instagram"></i>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-secondary transition-colors"
              >
                <i className="fab fa-twitter"></i>
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-secondary transition-colors"
              >
                <i className="fab fa-tiktok"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { name: "Home", path: "/" },
                { name: "Sports Facilities", path: "/sports" },
                { name: "About Us", path: "/about" },
                { name: "Contact", path: "/contact" },
                { name: "Book Now", path: "/reservation" },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-secondary transition-colors text-sm flex items-center"
                  >
                    <i className="fas fa-chevron-right text-xs mr-2"></i>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Sports */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4">Sports</h3>
            <ul className="space-y-2">
              {[
                "Basketball",
                "Volleyball",
                "Badminton",
                "Table Tennis",
                "Futsal",
                "Swimming",
              ].map((sport) => (
                <li key={sport}>
                  <Link
                    to="/sports"
                    className="text-gray-400 hover:text-secondary transition-colors text-sm flex items-center"
                  >
                    <i className="fas fa-circle text-[6px] mr-2"></i>
                    {sport}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start space-x-2">
                <i className="fas fa-map-marker-alt mt-1 text-secondary"></i>
                <span>Navotas City, Metro Manila, Philippines</span>
              </li>
              <li className="flex items-center space-x-2">
                <i className="fas fa-phone text-secondary"></i>
                <span>+63 (2) 1234-5678</span>
              </li>
              <li className="flex items-center space-x-2">
                <i className="fas fa-mobile-alt text-secondary"></i>
                <span>+63 912 345 6789</span>
              </li>
              <li className="flex items-center space-x-2">
                <i className="fas fa-envelope text-secondary"></i>
                <span>info@3dsportscenter.com</span>
              </li>
              <li className="flex items-center space-x-2">
                <i className="fas fa-clock text-secondary"></i>
                <span>Mon-Sun: 6:00 AM - 10:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              &copy; {currentYear} 3D&S Sports Center Navotas. All rights reserved.
            </p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <a href="/" className="text-gray-400 hover:text-secondary text-sm transition-colors">
                Privacy Policy
              </a>
              <a href="/" className="text-gray-400 hover:text-secondary text-sm transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
