import React from 'react';
import { TrendingUp, Shield, Briefcase, Megaphone, Newspaper, Smartphone } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: TrendingUp,
      title: "Real-time Mandi Rates",
      description: "Get live pricing data from mandis across India. Track price trends, compare rates, and make informed trading decisions.",
      image: "https://images.pexels.com/photos/6348119/pexels-photo-6348119.jpeg?auto=compress&cs=tinysrgb&w=400",
      benefits: ["Live price updates", "Historical data analysis", "Price alerts", "Multi-commodity tracking"]
    },
    {
      icon: Shield,
      title: "Verified Aadatiya & Businesses",
      description: "Connect with verified commission agents and businesses. Build trusted relationships with authenticated partners.",
      image: "https://images.pexels.com/photos/5591663/pexels-photo-5591663.jpeg?auto=compress&cs=tinysrgb&w=400",
      benefits: ["KYC verified profiles", "Rating system", "Transaction history", "Secure communications"]
    },
    {
      icon: Briefcase,
      title: "Agricultural Job Portal",
      description: "Find employment opportunities in agriculture sector. Connect job seekers with employers across the value chain.",
      image: "https://images.pexels.com/photos/2280547/pexels-photo-2280547.jpeg?auto=compress&cs=tinysrgb&w=400",
      benefits: ["Job matching", "Skill-based filtering", "Resume builder", "Career guidance"]
    },
    {
      icon: Megaphone,
      title: "Promotions & Advertisements",
      description: "Discover deals, offers, and promotions from agricultural businesses. Advertise your products and services.",
      image: "https://images.pexels.com/photos/5029857/pexels-photo-5029857.jpeg?auto=compress&cs=tinysrgb&w=400",
      benefits: ["Targeted advertising", "Deal notifications", "Business promotion tools", "ROI tracking"]
    },
    {
      icon: Newspaper,
      title: "Agricultural News Updates",
      description: "Stay informed with latest news, government policies, weather updates, and market insights.",
      image: "https://images.pexels.com/photos/1595385/pexels-photo-1595385.jpeg?auto=compress&cs=tinysrgb&w=400",
      benefits: ["Breaking news alerts", "Policy updates", "Weather forecasts", "Market analysis"]
    },
    {
      icon: Smartphone,
      title: "Mobile-First Platform",
      description: "Access all features on-the-go with our mobile-optimized platform. Available on web and mobile apps.",
      image: "https://images.pexels.com/photos/4386321/pexels-photo-4386321.jpeg?auto=compress&cs=tinysrgb&w=400",
      benefits: ["Responsive design", "Offline capabilities", "Push notifications", "Easy navigation"]
    }
  ];

  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Platform Features</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive suite of tools designed to revolutionize agricultural trading 
            and empower every stakeholder in the value chain.
          </p>
        </div>

        {/* Features grid */}
        <div className="space-y-20">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            const isEven = index % 2 === 0;
            
            return (
              <div key={index} className={`grid lg:grid-cols-2 gap-12 items-center ${!isEven ? 'lg:flex-row-reverse' : ''}`}>
                <div className={`${!isEven ? 'lg:order-2' : ''}`}>
                  <div className="flex items-center mb-6">
                    <div className="bg-green-100 p-3 rounded-xl mr-4">
                      <IconComponent className="h-8 w-8 text-green-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">{feature.title}</h3>
                  </div>
                  
                  <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                    {feature.description}
                  </p>
                  
                  <div className="space-y-3 mb-8">
                    {feature.benefits.map((benefit, benefitIndex) => (
                      <div key={benefitIndex} className="flex items-center">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                        <span className="text-gray-700">{benefit}</span>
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
                      src={feature.image}
                      alt={feature.title}
                      className="w-full h-80 object-cover rounded-2xl shadow-xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent rounded-2xl"></div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA section */}
        <div className="mt-20 bg-gradient-to-r from-green-600 to-amber-500 rounded-3xl p-12 text-center text-white">
          <h3 className="text-3xl font-bold mb-4">Ready to Transform Your Agricultural Business?</h3>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of farmers, traders, and businesses already using MandiLink
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-green-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Start Free Trial
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-green-600 transition-colors">
              Request Demo
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;