import React from 'react';
import { Heart, Users, BookOpen, Shield, Star } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-6">
            About Virtuoso Kids Care & Preschool
          </h2>
          <p className="text-xl text-blue-700 max-w-3xl mx-auto leading-relaxed">
            Located in the heart of Bronkhorstspruit, Gauteng, South Africa, we are dedicated to nurturing young virtuosos and helping every child discover their unique talents.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-blue-900">Our Philosophy</h3>
            <p className="text-lg text-gray-700 leading-relaxed">
              At Virtuoso, we believe every child is a masterpiece in the making. Our name reflects our commitment to excellence – just as a virtuoso musician demonstrates exceptional skill, we cultivate exceptional young minds through love, learning, and limitless possibilities.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Our qualified teachers and psychologists work together to create a curriculum-based approach that prepares children for their educational journey while ensuring they feel safe, loved, and inspired every single day.
            </p>
          </div>
          <div className="bg-white rounded-3xl p-8 shadow-xl">
            <img 
              src="https://images.pexels.com/photos/8363115/pexels-photo-8363115.jpeg" 
              alt="Children learning together"
              className="w-full h-64 object-cover rounded-2xl mb-6"
            />
            <h4 className="text-xl font-bold text-blue-900 mb-4">Why Choose Virtuoso?</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-green-500" />
                <span className="text-gray-700">Qualified teachers & psychologists</span>
              </li>
              <li className="flex items-center gap-3">
                <BookOpen className="w-5 h-5 text-blue-500" />
                <span className="text-gray-700">Curriculum-based learning approach</span>
              </li>
              <li className="flex items-center gap-3">
                <Heart className="w-5 h-5 text-red-500" />
                <span className="text-gray-700">Nurturing, family-like environment</span>
              </li>
              <li className="flex items-center gap-3">
                <Users className="w-5 h-5 text-purple-500" />
                <span className="text-gray-700">Small class sizes for individual attention</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:-translate-y-2">
            <div className="w-16 h-16 bg-gradient-to-br from-red-400 to-orange-400 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <h4 className="text-xl font-bold text-blue-900 text-center mb-3">Love & Care</h4>
            <p className="text-gray-600 text-center">Every child feels valued, safe, and loved in our nurturing environment</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:-translate-y-2">
            <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-blue-400 rounded-full flex items-center justify-center mx-auto mb-4">
              <BookOpen className="w-8 h-8 text-white" />
            </div>
            <h4 className="text-xl font-bold text-blue-900 text-center mb-3">Excellence</h4>
            <p className="text-gray-600 text-center">High-quality education delivered by qualified professionals</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:-translate-y-2">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h4 className="text-xl font-bold text-blue-900 text-center mb-3">Community</h4>
            <p className="text-gray-600 text-center">Building strong relationships with families and the Bronkhorstspruit community</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:-translate-y-2">
            <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-green-400 rounded-full flex items-center justify-center mx-auto mb-4">
              <Star className="w-8 h-8 text-white" />
            </div>
            <h4 className="text-xl font-bold text-blue-900 text-center mb-3">Growth</h4>
            <p className="text-gray-600 text-center">Helping each child discover and develop their unique talents and abilities</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;