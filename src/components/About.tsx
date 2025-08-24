import React from 'react';
import { Target, Eye, Award, Users } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About MandiLink</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            India's premier digital platform connecting agricultural businesses 
            and transforming traditional trading practices.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Digital Mediator for Agricultural Business
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                MandiLink serves as a comprehensive digital mediator between rice mills, 
                wheat mills, commission agents, and transport agencies across India. 
                Our platform bridges the gap between traditional agricultural trading 
                and modern digital commerce.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                We facilitate seamless connections, provide real-time market intelligence, 
                and ensure transparent transactions for all stakeholders in the agricultural 
                value chain.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                With our verified network of mills, traders, and transport partners, 
                we're building the future of agricultural business in India.
              </p>
            </div>

            {/* Mission & Vision cards */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                <div className="flex items-center mb-4">
                  <Target className="h-8 w-8 text-green-600 mr-3" />
                  <h4 className="text-xl font-bold text-gray-900">Our Mission</h4>
                </div>
                <p className="text-gray-600">
                  To digitize and streamline agricultural trading in India, 
                  making it transparent, efficient, and accessible for all stakeholders.
                </p>
              </div>

              <div className="bg-amber-50 p-6 rounded-xl border border-amber-100">
                <div className="flex items-center mb-4">
                  <Eye className="h-8 w-8 text-amber-600 mr-3" />
                  <h4 className="text-xl font-bold text-gray-900">Our Vision</h4>
                </div>
                <p className="text-gray-600">
                  To become the largest and most trusted agricultural business 
                  network in India, empowering every stakeholder to thrive.
                </p>
              </div>
            </div>
          </div>

          {/* Image and stats */}
          <div className="space-y-8">
            <div className="relative">
              <img
                src="https://ik.imagekit.io/5o1b8wwfo/2b0b7dda-8b8c-4c7d-b34f-f0d04e7cb914.jpeg?updatedAt=1756047483249"
                alt="Farmers and grain traders working together"
                className="w-full h-80 object-cover rounded-2xl shadow-xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
            </div>

            {/* Achievement stats */}
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center p-6 bg-gray-50 rounded-xl">
                <Award className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">Trusted</div>
                <div className="text-gray-600">Platform</div>
              </div>
              <div className="text-center p-6 bg-gray-50 rounded-xl">
                <Users className="h-8 w-8 text-amber-500 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">Growing</div>
                <div className="text-gray-600">Community</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;