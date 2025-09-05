import React from 'react';
import { Check, Star, Clock, Users, GraduationCap } from 'lucide-react';

const Pricing = () => {
  const pricingPlans = [
    {
      title: 'Preschool Full-Day',
      price: 'R1,200',
      period: 'per month',
      gradient: 'from-blue-500 to-purple-600',
      popular: false,
      features: [
        'Monday to Friday, 7:00 AM - 5:00 PM',
        'Curriculum-based learning program',
        'Nutritious meals and snacks',
        'Qualified teacher supervision',
        'Educational activities and play',
        'School readiness preparation',
        'Progress reports and assessments'
      ]
    },
    {
      title: 'Preschool Half-Day',
      price: 'R800',
      period: 'per month',
      gradient: 'from-green-500 to-teal-600',
      popular: true,
      features: [
        'Monday to Friday, 7:00 AM - 1:00 PM',
        'Core curriculum activities',
        'Morning snack and lunch',
        'Qualified teacher supervision',
        'Educational activities',
        'Social development focus',
        'Flexible pick-up times'
      ]
    },
    {
      title: 'Kids Hotel',
      price: 'R300',
      period: 'per night',
      gradient: 'from-orange-500 to-red-600',
      popular: false,
      features: [
        '24-hour supervised care',
        'Safe sleeping facilities',
        'All meals and snacks',
        'Evening and morning activities',
        'Qualified staff on duty',
        'Emergency contact available',
        'Weekend and holiday availability'
      ]
    }
  ];

  const additionalServices = [
    { service: 'House Calls - Hourly Rate', price: 'R80/hour' },
    { service: 'House Calls - Half Day (4 hours)', price: 'R300' },
    { service: 'House Calls - Full Day (8 hours)', price: 'R550' },
    { service: 'Extended Care (after 5 PM)', price: 'R50/hour' },
    { service: 'Weekend Care (Saturday/Sunday)', price: 'R150/day' },
    { service: 'Transportation Service', price: 'R200/month' }
  ];

  return (
    <section id="pricing" className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-6">
            Transparent Pricing
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Quality care and education at affordable rates. We believe every family should have access to excellent childcare services.
          </p>
        </div>

        {/* Main Pricing Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {pricingPlans.map((plan) => (
            <div 
              key={plan.title}
              className={`relative bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:transform hover:-translate-y-2 ${
                plan.popular ? 'ring-4 ring-yellow-400 scale-105' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-blue-900 px-6 py-2 rounded-full text-sm font-bold flex items-center gap-2">
                    <Star className="w-4 h-4" />
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <div className={`w-20 h-20 bg-gradient-to-br ${plan.gradient} rounded-full flex items-center justify-center mx-auto mb-6`}>
                  <GraduationCap className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-blue-900 mb-2">{plan.title}</h3>
                <div className="text-4xl font-bold text-blue-900 mb-1">{plan.price}</div>
                <p className="text-gray-600">{plan.period}</p>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full bg-gradient-to-r ${plan.gradient} text-white py-4 rounded-full font-bold text-lg hover:transform hover:scale-105 transition-all duration-300 shadow-lg`}>
                Get Started
              </button>
            </div>
          ))}
        </div>

        {/* Additional Services */}
        <div className="bg-white rounded-3xl p-8 shadow-xl">
          <h3 className="text-3xl font-bold text-blue-900 text-center mb-8">Additional Services</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalServices.map((service) => (
              <div key={service.service} className="flex justify-between items-center p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-200">
                <span className="text-gray-700 font-medium">{service.service}</span>
                <span className="text-blue-900 font-bold">{service.price}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Contact for Custom Quotes */}
        <div className="text-center mt-12">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 text-white">
            <Clock className="w-12 h-12 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-4">Need a Custom Package?</h3>
            <p className="text-lg mb-6 text-blue-100">
              We understand every family has unique needs. Contact us for personalized pricing options.
            </p>
            <button className="bg-white text-blue-900 px-8 py-3 rounded-full font-bold hover:transform hover:scale-105 transition-all duration-300 shadow-lg">
              Contact for Quote
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;