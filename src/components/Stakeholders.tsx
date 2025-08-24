import React from 'react';
import { Wheat, Truck, Users, Building2, Store, Briefcase } from 'lucide-react';

const Stakeholders: React.FC = () => {
  const stakeholders = [
    {
      icon: Wheat,
      title: "Farmers",
      description: "Primary producers who grow crops and sell them in mandis",
      benefits: [
        "Real-time price information",
        "Direct market access",
        "Weather updates",
        "Government scheme information",
        "Financial assistance guidance"
      ],
      image: "https://images.pexels.com/photos/2280551/pexels-photo-2280551.jpeg?auto=compress&cs=tinysrgb&w=400",
      color: "green"
    },
    {
      icon: Users,
      title: "Aadatiyas (Commission Agents)",
      description: "Licensed intermediaries who facilitate trade between farmers and buyers",
      benefits: [
        "Digital ledger management",
        "Client relationship tools",
        "Market intelligence",
        "Transaction tracking",
        "Commission calculation"
      ],
      image: "https://images.pexels.com/photos/6348119/pexels-photo-6348119.jpeg?auto=compress&cs=tinysrgb&w=400",
      color: "blue"
    },
    {
      icon: Store,
      title: "Traders & Wholesalers",
      description: "Bulk buyers who purchase agricultural produce for distribution",
      benefits: [
        "Supplier verification",
        "Bulk order management",
        "Quality assurance",
        "Logistics coordination",
        "Payment processing"
      ],
      image: "https://images.pexels.com/photos/5591663/pexels-photo-5591663.jpeg?auto=compress&cs=tinysrgb&w=400",
      color: "amber"
    },
    {
      icon: Truck,
      title: "Transport Operators",
      description: "Logistics providers who move agricultural produce from farms to markets",
      benefits: [
        "Load booking system",
        "Route optimization",
        "Real-time tracking",
        "Payment security",
        "Vehicle verification"
      ],
      image: "https://images.pexels.com/photos/8199159/pexels-photo-8199159.jpeg?auto=compress&cs=tinysrgb&w=400",
      color: "red"
    },
    {
      icon: Building2,
      title: "Processors & Mills",
      description: "Industries that process raw agricultural produce into finished products",
      benefits: [
        "Raw material sourcing",
        "Quality specifications",
        "Contract farming",
        "Inventory management",
        "Supply chain visibility"
      ],
      image: "https://images.pexels.com/photos/5029857/pexels-photo-5029857.jpeg?auto=compress&cs=tinysrgb&w=400",
      color: "purple"
    },
    {
      icon: Briefcase,
      title: "Financial Institutions",
      description: "Banks and NBFCs providing financial services to agricultural sector",
      benefits: [
        "Credit assessment",
        "Loan processing",
        "Insurance products",
        "Digital payments",
        "Risk management"
      ],
      image: "https://images.pexels.com/photos/4386321/pexels-photo-4386321.jpeg?auto=compress&cs=tinysrgb&w=400",
      color: "indigo"
    }
  ];

  const getColorClasses = (color: string) => {
    const colorMap = {
      green: "bg-green-100 text-green-600 border-green-200",
      blue: "bg-blue-100 text-blue-600 border-blue-200",
      amber: "bg-amber-100 text-amber-600 border-amber-200",
      red: "bg-red-100 text-red-600 border-red-200",
      purple: "bg-purple-100 text-purple-600 border-purple-200",
      indigo: "bg-indigo-100 text-indigo-600 border-indigo-200"
    };
    return colorMap[color as keyof typeof colorMap] || colorMap.green;
  };

  return (
    <section id="stakeholders" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Stakeholders</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            MandiLink serves a diverse ecosystem of agricultural stakeholders, 
            each playing a crucial role in the agricultural value chain.
          </p>
        </div>

        {/* Stakeholders grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {stakeholders.map((stakeholder, index) => {
            const IconComponent = stakeholder.icon;
            const colorClasses = getColorClasses(stakeholder.color);
            
            return (
              <div key={index} className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="relative">
                  <img
                    src={stakeholder.image}
                    alt={stakeholder.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <div className={`p-3 rounded-xl border ${colorClasses}`}>
                      <IconComponent className="h-6 w-6" />
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {stakeholder.title}
                  </h3>
                  <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                    {stakeholder.description}
                  </p>
                  
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-900 text-sm">Key Benefits:</h4>
                    <ul className="space-y-1">
                      {stakeholder.benefits.slice(0, 3).map((benefit, benefitIndex) => (
                        <li key={benefitIndex} className="flex items-center text-sm text-gray-600">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2 flex-shrink-0"></div>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Ecosystem diagram */}
        <div className="bg-gradient-to-br from-green-50 to-amber-50 rounded-3xl p-12 text-center">
          <h3 className="text-3xl font-bold text-gray-900 mb-8">Connected Ecosystem</h3>
          <p className="text-lg text-gray-600 mb-8 max-w-3xl mx-auto">
            MandiLink creates a unified digital ecosystem where all stakeholders can interact, 
            trade, and grow together, fostering transparency and efficiency across the 
            agricultural value chain.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {stakeholders.map((stakeholder, index) => {
              const IconComponent = stakeholder.icon;
              return (
                <div key={index} className="flex flex-col items-center">
                  <div className="bg-white p-4 rounded-2xl shadow-lg mb-3 border border-gray-100">
                    <IconComponent className="h-8 w-8 text-green-600" />
                  </div>
                  <span className="text-sm font-medium text-gray-700 text-center">
                    {stakeholder.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Impact section */}
        <div className="mt-16 text-center">
          <h3 className="text-3xl font-bold text-gray-900 mb-8">Our Impact</h3>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="p-6">
              <div className="text-4xl font-bold text-green-600 mb-2">500+</div>
              <div className="text-gray-600">Registered Mandis</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-green-600 mb-2">10,000+</div>
              <div className="text-gray-600">Active Farmers</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-green-600 mb-2">2,500+</div>
              <div className="text-gray-600">Verified Traders</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-green-600 mb-2">₹50Cr+</div>
              <div className="text-gray-600">Transaction Value</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stakeholders;