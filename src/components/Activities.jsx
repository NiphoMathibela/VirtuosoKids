import React from 'react';
import { Zap, Music, Palette, Trophy, Ambulance as Dance, Heart } from 'lucide-react';

const Activities = () => {
  const activities = [
    {
      title: 'Sports & Physical Development',
      icon: Trophy,
      color: 'from-red-400 to-orange-400',
      description: 'Building strength, coordination, and teamwork through fun sports activities.',
      activities: ['Soccer', 'Swimming', 'Athletics', 'Playground Games']
    },
    {
      title: 'Creative Arts & Crafts',
      icon: Palette,
      color: 'from-purple-400 to-pink-400',
      description: 'Fostering creativity and fine motor skills through artistic expression.',
      activities: ['Painting', 'Drawing', 'Clay Work', 'Craft Projects']
    },
    {
      title: 'Music & Performance',
      icon: Music,
      color: 'from-blue-400 to-indigo-400',
      description: 'Developing rhythm, expression, and confidence through musical activities.',
      activities: ['Singing', 'Instruments', 'Music Theory', 'Group Performances']
    },
    {
      title: 'Dance & Movement',
      icon: Dance,
      color: 'from-green-400 to-teal-400',
      description: 'Building grace, rhythm, and self-expression through various dance styles.',
      activities: ['Ballet', 'Modern Dance', 'Cultural Dances', 'Movement Games']
    },
    {
      title: 'Extra-Mural Activities',
      icon: Zap,
      color: 'from-yellow-400 to-orange-400',
      description: 'Exciting after-school programs that expand learning beyond the classroom.',
      activities: ['Science Experiments', 'Drama Club', 'Reading Club', 'Nature Walks']
    },
    {
      title: 'Mommy Health Classes',
      icon: Heart,
      color: 'from-pink-400 to-rose-400',
      description: 'Supporting mothers with wellness programs while children are cared for.',
      activities: ['Yoga', 'Fitness Classes', 'Wellness Workshops', 'Support Groups']
    }
  ];

  return (
    <section id="activities" className="py-20 bg-gradient-to-br from-yellow-50 via-green-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-blue-900 mb-6">
            Enriching Activities
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From sports to creative arts, dancing to mommy health classes – we offer a rainbow of activities to help every child shine bright.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activities.map((activity, index) => (
            <div 
              key={activity.title}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:-translate-y-2 group"
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${activity.color} rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <activity.icon className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="text-xl font-bold text-blue-900 text-center mb-4">
                {activity.title}
              </h3>
              
              <p className="text-gray-600 text-center mb-6 leading-relaxed">
                {activity.description}
              </p>

              <div className="space-y-2">
                {activity.activities.map((item) => (
                  <div key={item} className="flex items-center justify-center gap-2 text-sm text-gray-600">
                    <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${activity.color}`}></div>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-white rounded-3xl p-8 shadow-xl max-w-3xl mx-auto">
            <h3 className="text-3xl font-bold text-blue-900 mb-4">
              Ready to Explore?
            </h3>
            <p className="text-lg text-gray-600 mb-6">
              Contact us to learn more about our enriching activities and how they can benefit your child's development.
            </p>
            <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3 rounded-full font-semibold hover:transform hover:scale-105 transition-all duration-300 shadow-lg">
              Schedule a Tour
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Activities;