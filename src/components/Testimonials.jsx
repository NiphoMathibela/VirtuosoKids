import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sarah Mitchell',
      location: 'Bronkhorstspruit',
      text: 'Virtuoso has been a blessing for our family. The teachers are incredibly caring and professional. My daughter Emma has grown so much in confidence and loves going to school every day.',
      rating: 5,
      gradient: 'from-pink-400 to-rose-400'
    },
    {
      name: 'David and Lisa Chen',
      location: 'Bronkhorstspruit',
      text: 'The Kids Hotel service saved us when we had a family emergency. The staff took such good care of our twins overnight, and they actually had a wonderful time! Truly professional.',
      rating: 5,
      gradient: 'from-blue-400 to-purple-400'
    },
    {
      name: 'Nomsa Mbeki',
      location: 'Bronkhorstspruit',
      text: 'I love the curriculum-based approach at Virtuoso. My son is now reading at age 4 and is so well-prepared for Grade R. The qualified teachers make all the difference.',
      rating: 5,
      gradient: 'from-green-400 to-teal-400'
    },
    {
      name: 'James and Mary Johnson',
      location: 'Bronkhorstspruit',
      text: 'The house call service is incredibly convenient. Having a qualified caregiver come to our home when needed gives us such peace of mind. The staff is reliable and wonderful with children.',
      rating: 5,
      gradient: 'from-orange-400 to-red-400'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-6">
            What Parents Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it – hear from the families who trust us with their most precious gifts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={testimonial.name}
              className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:-translate-y-1 relative overflow-hidden"
            >
              <div className={`absolute top-0 left-0 w-full h-2 bg-gradient-to-r ${testimonial.gradient}`}></div>
              
              <div className="flex items-center justify-between mb-6">
                <Quote className="w-8 h-8 text-gray-300" />
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>

              <p className="text-gray-700 text-lg leading-relaxed mb-6 italic">
                "{testimonial.text}"
              </p>

              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 bg-gradient-to-br ${testimonial.gradient} rounded-full flex items-center justify-center text-white font-bold`}>
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-blue-900">{testimonial.name}</h4>
                  <p className="text-gray-600 text-sm">{testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Photo Gallery Preview */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold text-blue-900 text-center mb-12">
            Life at Virtuoso
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <img 
              src="https://images.pexels.com/photos/8613203/pexels-photo-8613203.jpeg" 
              alt="Children playing"
              className="w-full h-48 object-cover rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105"
            />
            <img 
              src="https://images.pexels.com/photos/8613271/pexels-photo-8613271.jpeg" 
              alt="Learning activities"
              className="w-full h-48 object-cover rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105"
            />
            <img 
              src="https://images.pexels.com/photos/8613312/pexels-photo-8613312.jpeg" 
              alt="Creative time"
              className="w-full h-48 object-cover rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105"
            />
            <img 
              src="https://images.pexels.com/photos/8363115/pexels-photo-8363115.jpeg" 
              alt="Group activities"
              className="w-full h-48 object-cover rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;