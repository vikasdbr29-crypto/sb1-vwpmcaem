import React from 'react';
import { TrendingUp, Users, Building2, Truck } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative bg-gradient-to-br from-green-50 to-amber-50 overflow-hidden pt-24">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23059669' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Join the <span className="text-green-600">Largest Agricultural</span>
                <br />
                <span className="text-amber-500">Business Network</span>
                <br />
                in  India
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Connecting rice mills, commission agents, transporters, and traders 
                in one digital platform. Transform your agricultural business with 
                real-time market data and verified business connections.
              </p>
            </div>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => scrollToSection('contact')}
                className="bg-green-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-green-700 transition-colors shadow-lg"
              >
                Get Started
              </button>
              <button 
                onClick={() => scrollToSection('about')}
                className="border-2 border-green-600 text-green-600 px-8 py-4 rounded-lg font-semibold hover:bg-green-50 transition-colors"
              >
                Learn More
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">500+</div>
                <div className="text-gray-600">Rice Mills</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">2,500+</div>
                <div className="text-gray-600">Active Traders</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">1,000+</div>
                <div className="text-gray-600">Transport Partners</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">24/7</div>
                <div className="text-gray-600">Support</div>
              </div>
            </div>
          </div>

          {/* Hero image */}
          <div className="relative">
            <div className="bg-gradient-to-r from-green-400 to-amber-400 rounded-3xl p-1">
              <div className="bg-white rounded-3xl p-8">
                <img
                  src="https://ik.imagekit.io/5o1b8wwfo/d04ddb94-85d3-4a3d-92a8-37629129acee.jpeg?updatedAt=1756047483422"
                  alt="Rice mill and agricultural processing facility"
                  className="w-full h-80 object-cover rounded-2xl"
                />
              </div>
            </div>
            
            {/* Floating cards */}
            <div className="absolute -top-4 -left-4 bg-white rounded-xl shadow-lg p-4 border border-green-100">
              <div className="flex items-center space-x-2">
                <TrendingUp className="h-8 w-8 text-green-600" />
                <div>
                  <div className="font-bold text-green-600">₹2,850</div>
                  <div className="text-xs text-gray-500">Paddy Price/Quintal</div>
                </div>
              </div>
            </div>
            
            <div className="absolute -bottom-4 -right-4 bg-white rounded-xl shadow-lg p-4 border border-amber-100">
              <div className="flex items-center space-x-2">
                <Building2 className="h-8 w-8 text-amber-500" />
                <div>
                  <div className="font-bold text-amber-500">500+</div>
                  <div className="text-xs text-gray-500">Verified Mills</div>
                </div>
              </div>
            </div>

            <div className="absolute top-1/2 -right-8 bg-white rounded-xl shadow-lg p-4 border border-blue-100">
              <div className="flex items-center space-x-2">
                <Truck className="h-8 w-8 text-blue-500" />
                <div>
                  <div className="font-bold text-blue-500">1000+</div>
                  <div className="text-xs text-gray-500">Transport Partners</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;