import React from 'react';
import { Heart, MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-blue-900 to-purple-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Virtuoso</h3>
                <p className="text-blue-200 text-sm">Kids Care & Preschool</p>
              </div>
            </div>
            <p className="text-blue-100 leading-relaxed">
              Nurturing young minds and helping every child discover their unique talents in Bronkhorstspruit, Gauteng.
            </p>
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors cursor-pointer">
                <Facebook className="w-5 h-5" />
              </div>
              <div className="w-10 h-10 bg-pink-600 rounded-full flex items-center justify-center hover:bg-pink-500 transition-colors cursor-pointer">
                <Instagram className="w-5 h-5" />
              </div>
              <div className="w-10 h-10 bg-blue-400 rounded-full flex items-center justify-center hover:bg-blue-300 transition-colors cursor-pointer">
                <Twitter className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#about" className="text-blue-100 hover:text-yellow-400 transition-colors">About Us</a></li>
              <li><a href="#programs" className="text-blue-100 hover:text-yellow-400 transition-colors">Our Programs</a></li>
              <li><a href="#activities" className="text-blue-100 hover:text-yellow-400 transition-colors">Activities</a></li>
              <li><a href="#pricing" className="text-blue-100 hover:text-yellow-400 transition-colors">Pricing</a></li>
              <li><a href="#contact" className="text-blue-100 hover:text-yellow-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="text-lg font-bold mb-6">Our Programs</h4>
            <ul className="space-y-3">
              <li className="text-blue-100">Preschool (Full & Half Day)</li>
              <li className="text-blue-100">Kids Hotel (24/7 Care)</li>
              <li className="text-blue-100">House Calls</li>
              <li className="text-blue-100">Sports & Activities</li>
              <li className="text-blue-100">Mommy Health Classes</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-yellow-400 mt-1" />
                <div>
                  <p className="text-blue-100">123 Rainbow Street</p>
                  <p className="text-blue-100">Bronkhorstspruit, Gauteng</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-yellow-400" />
                <p className="text-blue-100">+27 (0)12 825 1234</p>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-yellow-400" />
                <p className="text-blue-100">hello@virtuosokids.co.za</p>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-yellow-400 mt-1" />
                <div>
                  <p className="text-blue-100">Mon-Fri: 6:30 AM - 6:00 PM</p>
                  <p className="text-blue-100">Saturday: 7:00 AM - 2:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-blue-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-blue-200 text-sm">
            © 2024 Virtuoso Kids Care & Preschool. All rights reserved.
          </p>
          <p className="text-blue-200 text-sm mt-4 md:mt-0">
            Proudly serving Bronkhorstspruit families since 2019
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;