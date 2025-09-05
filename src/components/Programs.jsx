import React from 'react';
import { GraduationCap, Home, UserCheck, Clock, Shield, Star } from 'lucide-react';

const Programs = () => {
  const programs = [
    {
      title: 'Preschool Program',
      icon: GraduationCap,
      gradient: 'from-blue-500 to-purple-600',
      description: 'Our flagship curriculum-based program designed to prepare children for their educational journey.',
      features: [
        'Ages 2-6 years',
        'Curriculum-based learning',
        'Qualified teachers',
        'Small class sizes',
        'Full-day and half-day options'
      ],
      image: 'https://images.pexels.com/photos/8613312/pexels-photo-8613312.jpeg'
    },
    {
      title: 'Kids Hotel',
      icon: Home,
      gradient: 'from-green-500 to-teal-600',
      description: '24-hour care service providing a safe, comfortable home away from home for children.',
      features: [
        '24/7 supervised care',
        'Holiday and weekend stays',
        'Safe sleeping facilities',
        'Nutritious meals provided',
        'Fun activities throughout'
      ],
      image: 'https://images.pexels.com/photos/8613067/pexels-photo-8613067.jpeg'
    },
    {
      title: 'House Calls',
      icon: UserCheck,
      gradient: 'from-orange-500 to-red-600',
      description: 'Professional in-home childcare services bringing Virtuoso quality directly to your home.',
      features: [
        'Qualified caregivers',
        'Flexible scheduling',
        'In-home convenience',
        'Educational activities',
        'Peace of mind for parents'
      ],
      image: 'https://images.pexels.com/photos/8613271/pexels-photo-8613271.jpeg'
    }
  ];

  return (
    <section id="programs" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-6">
            Our Programs
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive care solutions designed to meet every family's needs, backed by qualified professionals and curriculum-based excellence.
          </p>
        </div>

        <div className="space-y-12">
          {programs.map((program, index) => (
            <div key={program.title} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
              index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
            }`}>
              <div className={`space-y-6 ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                <div className="flex items-center gap-4">
                  <div className={`w-16 h-16 bg-gradient-to-br ${program.gradient} rounded-full flex items-center justify-center`}>
                    <program.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-blue-900">{program.title}</h3>
                </div>
                
                <p className="text-lg text-gray-700 leading-relaxed">
                  {program.description}
                </p>

                <div className="space-y-3">
                  {program.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-3">
                      <Star className="w-5 h-5 text-yellow-500" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>

                <button className={`bg-gradient-to-r ${program.gradient} text-white px-6 py-3 rounded-full font-semibold hover:transform hover:scale-105 transition-all duration-300 shadow-lg`}>
                  Learn More
                </button>
              </div>

              <div className={`${index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                <div className="relative group">
                  <div className={`absolute -inset-4 bg-gradient-to-r ${program.gradient} rounded-3xl opacity-20 group-hover:opacity-30 transition-opacity duration-300`}></div>
                  <img 
                    src={program.image}
                    alt={program.title}
                    className="relative w-full h-80 object-cover rounded-2xl shadow-xl"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programs;