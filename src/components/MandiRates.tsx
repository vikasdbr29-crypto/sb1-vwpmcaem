import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, RefreshCw, MapPin, Calendar, AlertCircle } from 'lucide-react';

interface MandiRate {
  id: string;
  commodity: string;
  variety: string;
  market: string;
  state: string;
  minPrice: number;
  maxPrice: number;
  modalPrice: number;
  priceUnit: string;
  lastUpdated: string;
  trend: 'up' | 'down' | 'stable';
  changePercent: number;
}

const MandiRates: React.FC = () => {
  const [rates, setRates] = useState<MandiRate[]>([]);
  const [loading, setLoading] = useState(false);
  const [lastRefresh, setLastRefresh] = useState<Date>(new Date());
  const [selectedState, setSelectedState] = useState<string>('all');
  const [selectedCommodity, setSelectedCommodity] = useState<string>('all');

  // Mock data for demonstration - will be replaced with API calls
  const mockRates: MandiRate[] = [
    {
      id: '1',
      commodity: 'Paddy (Dhan)',
      variety: 'Common',
      market: 'Karnal',
      state: 'Haryana',
      minPrice: 2750,
      maxPrice: 2850,
      modalPrice: 2800,
      priceUnit: '₹/Quintal',
      lastUpdated: '2025-01-14T10:30:00Z',
      trend: 'up',
      changePercent: 2.5
    },
    {
      id: '2',
      commodity: 'Rice',
      variety: 'Basmati',
      market: 'Amritsar',
      state: 'Punjab',
      minPrice: 4200,
      maxPrice: 4500,
      modalPrice: 4350,
      priceUnit: '₹/Quintal',
      lastUpdated: '2025-01-14T10:15:00Z',
      trend: 'down',
      changePercent: -1.2
    },
    {
      id: '3',
      commodity: 'Wheat',
      variety: 'HD-2967',
      market: 'Meerut',
      state: 'Uttar Pradesh',
      minPrice: 2400,
      maxPrice: 2480,
      modalPrice: 2440,
      priceUnit: '₹/Quintal',
      lastUpdated: '2025-01-14T09:45:00Z',
      trend: 'stable',
      changePercent: 0.1
    },
    {
      id: '4',
      commodity: 'Paddy (Dhan)',
      variety: 'Grade A',
      market: 'Rohtak',
      state: 'Haryana',
      minPrice: 2900,
      maxPrice: 3000,
      modalPrice: 2950,
      priceUnit: '₹/Quintal',
      lastUpdated: '2025-01-14T10:00:00Z',
      trend: 'up',
      changePercent: 3.2
    },
    {
      id: '5',
      commodity: 'Rice',
      variety: 'PR-11',
      market: 'Ludhiana',
      state: 'Punjab',
      minPrice: 3800,
      maxPrice: 4000,
      modalPrice: 3900,
      priceUnit: '₹/Quintal',
      lastUpdated: '2025-01-14T09:30:00Z',
      trend: 'up',
      changePercent: 1.8
    },
    {
      id: '6',
      commodity: 'Wheat',
      variety: 'PBW-343',
      market: 'Hisar',
      state: 'Haryana',
      minPrice: 2350,
      maxPrice: 2420,
      modalPrice: 2385,
      priceUnit: '₹/Quintal',
      lastUpdated: '2025-01-14T08:45:00Z',
      trend: 'stable',
      changePercent: -0.3
    }
  ];

  useEffect(() => {
    // Initialize with mock data
    setRates(mockRates);
  }, []);

  const refreshRates = async () => {
    setLoading(true);
    
    // Simulate API call delay
    setTimeout(() => {
      // In production, this would be an actual API call
      // const response = await fetch('/api/mandi-rates');
      // const data = await response.json();
      // setRates(data);
      
      setRates(mockRates);
      setLastRefresh(new Date());
      setLoading(false);
    }, 1500);
  };

  const filteredRates = rates.filter(rate => {
    const stateMatch = selectedState === 'all' || rate.state === selectedState;
    const commodityMatch = selectedCommodity === 'all' || rate.commodity === selectedCommodity;
    return stateMatch && commodityMatch;
  });

  const states = [...new Set(rates.map(rate => rate.state))];
  const commodities = [...new Set(rates.map(rate => rate.commodity))];

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-green-500" />;
      case 'down':
        return <TrendingDown className="h-4 w-4 text-red-500" />;
      default:
        return <div className="h-4 w-4 bg-gray-400 rounded-full"></div>;
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'up':
        return 'text-green-600';
      case 'down':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-IN', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  return (
    <section id="mandi-rates" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Live Mandi Rates</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Real-time commodity prices from major mandis across North India. 
            Stay updated with the latest market trends and make informed trading decisions.
          </p>
          
          {/* API Integration Notice */}
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-8 max-w-2xl mx-auto">
            <div className="flex items-center justify-center">
              <AlertCircle className="h-5 w-5 text-amber-600 mr-2" />
              <span className="text-amber-800 font-medium">
                API Integration Coming Soon - Currently showing sample data
              </span>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex flex-col sm:flex-row gap-4">
              {/* State Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
                <select
                  value={selectedState}
                  onChange={(e) => setSelectedState(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  <option value="all">All States</option>
                  {states.map(state => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
              </div>

              {/* Commodity Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Commodity</label>
                <select
                  value={selectedCommodity}
                  onChange={(e) => setSelectedCommodity(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  <option value="all">All Commodities</option>
                  {commodities.map(commodity => (
                    <option key={commodity} value={commodity}>{commodity}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Refresh Button */}
            <div className="flex items-center gap-4">
              <div className="text-sm text-gray-600">
                Last updated: {lastRefresh.toLocaleTimeString('en-IN', { 
                  hour: '2-digit', 
                  minute: '2-digit',
                  hour12: true 
                })}
              </div>
              <button
                onClick={refreshRates}
                disabled={loading}
                className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center disabled:opacity-50"
              >
                <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                {loading ? 'Refreshing...' : 'Refresh'}
              </button>
            </div>
          </div>
        </div>

        {/* Rates Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRates.map((rate) => (
            <div key={rate.id} className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow">
              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{rate.commodity}</h3>
                    <p className="text-sm text-gray-600">{rate.variety}</p>
                  </div>
                  <div className="flex items-center">
                    {getTrendIcon(rate.trend)}
                    <span className={`ml-1 text-sm font-medium ${getTrendColor(rate.trend)}`}>
                      {rate.changePercent > 0 ? '+' : ''}{rate.changePercent}%
                    </span>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-center text-gray-600 mb-4">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span className="text-sm">{rate.market}, {rate.state}</span>
                </div>

                {/* Prices */}
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Modal Price:</span>
                    <span className="text-lg font-bold text-green-600">
                      {rate.modalPrice} {rate.priceUnit}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">Range:</span>
                    <span className="text-gray-900">
                      {rate.minPrice} - {rate.maxPrice} {rate.priceUnit}
                    </span>
                  </div>
                </div>

                {/* Last Updated */}
                <div className="flex items-center text-xs text-gray-500 pt-2 border-t border-gray-100">
                  <Calendar className="h-3 w-3 mr-1" />
                  <span>Updated: {formatTime(rate.lastUpdated)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredRates.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <TrendingUp className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No rates found</h3>
            <p className="text-gray-600">Try adjusting your filters to see more results.</p>
          </div>
        )}

        {/* API Integration Info */}
        <div className="mt-16 bg-gradient-to-r from-green-600 to-amber-500 rounded-3xl p-12 text-center text-white">
          <h3 className="text-3xl font-bold mb-4">Real-time Data Integration</h3>
          <p className="text-xl mb-8 opacity-90">
            Our platform is ready for API integration with government mandi data sources
          </p>
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-2xl font-bold mb-2">500+</div>
              <div className="opacity-90">Mandis Covered</div>
            </div>
            <div>
              <div className="text-2xl font-bold mb-2">15min</div>
              <div className="opacity-90">Update Frequency</div>
            </div>
            <div>
              <div className="text-2xl font-bold mb-2">24/7</div>
              <div className="opacity-90">Data Availability</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MandiRates;