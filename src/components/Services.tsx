import React from 'react';
import { TrendingUp, Users, Truck, BarChart3, Shield, Clock } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      icon: TrendingUp,
      title: "Real-time Mandi Rates",
      description: "Get live pricing data from mandis across  India. Track price trends, compare rates, and make informed trading decisions with our comprehensive market intelligence system.",
      image: "https://ik.imagekit.io/5o1b8wwfo/740b08ed-0c84-4e5c-a35b-b5c838e98f93.jpeg?updatedAt=1756047483403=600",
      features: [
        "Live price updates every 15 minutes",
        "Historical price trend analysis",
        "Price alerts and notifications",
        "Multi-commodity tracking",
        "Regional price comparisons"
      ],
      status: "API Integration Coming Soon"
    },
    {
      icon: Users,
      title: "Business Networking",
      description: "Connect with verified rice mills, wheat mills, commission agents, and traders. Build trusted business relationships through our comprehensive networking platform.",
      image: "https://ik.imagekit.io/5o1b8wwfo/53e6427e-44fd-47ba-a6ed-0609526ccf83.jpeg?updatedAt=1756047483368=600",
      features: [
        "Verified business profiles",
        "Direct communication tools",
        "Business matching algorithms",
        "Rating and review system",
        "Contract management tools"
      ],
      status: "Active"
    },
    {
      icon: Truck,
      title: "Logistics Support",
      description: "Access our network of registered transport agencies for efficient goods movement. Get competitive rates and reliable logistics solutions for your agricultural products.",
      image: "https://ik.imagekit.io/5o1b8wwfo/c85c7902-9e54-4acb-a931-3f43f7e91110.jpeg?updatedAt=1756047483356=600",
      features: [
        "Verified transport partners",
        "Real-time vehicle tracking",
        "Competitive freight rates",
        "Load matching services",
        "Insurance coverage options"
      ],
      status: "Active"
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive digital solutions designed to transform agricultural 
            trading and business operations across  India.
          </p>
        </div>

        {/* Services grid */}
        <div className="space-y-20">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            const isEven = index % 2 === 0;
            
            return (
              <div key={index} className={`grid lg:grid-cols-2 gap-12 items-center ${!isEven ? 'lg:flex-row-reverse' : ''}`}>
                <div className={`${!isEven ? 'lg:order-2' : ''}`}>
                  <div className="flex items-center mb-6">
                    <div className="bg-green-100 p-3 rounded-xl mr-4">
                      <IconComponent className="h-8 w-8 text-green-600" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">{service.title}</h3>
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mt-1 ${
                        service.status === 'Active' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-amber-100 text-amber-800'
                      }`}>
                        {service.status}
                      </span>
                    </div>
                  </div>
                  
                  <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  
                  <div className="space-y-3 mb-8">
                    <h4 className="font-semibold text-gray-900">Key Features:</h4>
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-3 flex-shrink-0"></div>
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <button className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold">
                    Learn More
                  </button>
                </div>
                
                <div className={`${!isEven ? 'lg:order-1' : ''}`}>
                  <div className="relative">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-80 object-cover rounded-2xl shadow-xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent rounded-2xl"></div>
                    
                    {/* Service status badge */}
                    <div className="absolute top-4 right-4">
                      <div className={`px-4 py-2 rounded-lg font-semibold text-sm ${
                        service.status === 'Active' 
                          ? 'bg-green-500 text-white' 
                          : 'bg-amber-500 text-white'
                      }`}>
                        {service.status}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional features */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">Why Choose MandiLink?</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-white rounded-xl shadow-lg">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-green-600" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">Verified Network</h4>
              <p className="text-gray-600">
                All our partners are thoroughly verified and authenticated 
                to ensure secure and reliable business transactions.
              </p>
            </div>
            
            <div className="text-center p-6 bg-white rounded-xl shadow-lg">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="h-8 w-8 text-amber-600" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">Market Intelligence</h4>
              <p className="text-gray-600">
                Access comprehensive market data, trends, and insights 
                to make informed business decisions and maximize profits.
              </p>
            </div>
            
            <div className="text-center p-6 bg-white rounded-xl shadow-lg">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-blue-600" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">24/7 Support</h4>
              <p className="text-gray-600">
                Round-the-clock customer support to assist you with 
                any queries or issues you may encounter on our platform.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;