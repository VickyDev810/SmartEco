'use client';

import { useState, useEffect } from 'react';
import { User, VendorProfile, Product } from '../types';
import { MapPin, Star, Phone, MessageCircle, TrendingUp, TrendingDown } from 'lucide-react';
import { sampleProducts } from '../data/categories';

interface VendorMarketplaceProps {
  user: User;
  onStartNegotiation: (vendor: VendorProfile, product: Product) => void;
}

export default function VendorMarketplace({ user, onStartNegotiation }: VendorMarketplaceProps) {
  const [vendors, setVendors] = useState<VendorProfile[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceFilter, setPriceFilter] = useState<'low' | 'high' | 'all'>('all');

  useEffect(() => {
    // Generate sample vendors based on user's category
    generateSampleVendors();
  }, [user.category]);

  const generateSampleVendors = () => {
    const categoryProducts = sampleProducts[user.category.id as keyof typeof sampleProducts] || [];
    
    const sampleVendors: VendorProfile[] = [
      {
        id: '1',
        name: 'राम कुमार',
        location: 'जयपुर मंडी',
        category: user.category,
        subcategory: 'vegetables',
        experience: 8,
        language: 'hindi',
        type: 'vendor',
        rating: 4.5,
        isOnline: true,
        profileComplete: true,
        products: categoryProducts.slice(0, 3).map((p, i) => ({
          id: `${i + 1}`,
          name: p.name,
          category: user.category.id,
          subcategory: 'vegetables',
          price: p.basePrice + Math.floor(Math.random() * 10) - 5,
          unit: p.unit,
          quality: 'standard' as const,
          quantity: 100 + Math.floor(Math.random() * 200),
          description: `Fresh ${p.name} from local farm`,
          images: [],
          vendorId: '1'
        })),
        currentPrices: {},
        availability: 'Available now',
        deliveryOptions: ['Self pickup', 'Home delivery'],
        paymentMethods: ['Cash', 'UPI'],
        businessHours: '6 AM - 8 PM'
      },
      {
        id: '2',
        name: 'सुनीता देवी',
        location: 'जयपुर मंडी',
        category: user.category,
        subcategory: 'vegetables',
        experience: 12,
        language: 'hindi',
        type: 'vendor',
        rating: 4.8,
        isOnline: true,
        profileComplete: true,
        products: categoryProducts.slice(1, 4).map((p, i) => ({
          id: `${i + 4}`,
          name: p.name,
          category: user.category.id,
          subcategory: 'vegetables',
          price: p.basePrice + Math.floor(Math.random() * 8) - 4,
          unit: p.unit,
          quality: 'premium' as const,
          quantity: 80 + Math.floor(Math.random() * 150),
          description: `Premium quality ${p.name}`,
          images: [],
          vendorId: '2'
        })),
        currentPrices: {},
        availability: 'Available now',
        deliveryOptions: ['Self pickup', 'Home delivery', 'Bulk delivery'],
        paymentMethods: ['Cash', 'UPI', 'Credit'],
        businessHours: '5 AM - 9 PM'
      },
      {
        id: '3',
        name: 'मोहन लाल',
        location: 'जयपुर मंडी',
        category: user.category,
        subcategory: 'vegetables',
        experience: 5,
        language: 'hindi',
        type: 'vendor',
        rating: 4.2,
        isOnline: false,
        profileComplete: true,
        products: categoryProducts.slice(0, 2).map((p, i) => ({
          id: `${i + 7}`,
          name: p.name,
          category: user.category.id,
          subcategory: 'vegetables',
          price: p.basePrice + Math.floor(Math.random() * 6) - 3,
          unit: p.unit,
          quality: 'economy' as const,
          quantity: 150 + Math.floor(Math.random() * 100),
          description: `Good quality ${p.name} at best price`,
          images: [],
          vendorId: '3'
        })),
        currentPrices: {},
        availability: 'Available tomorrow',
        deliveryOptions: ['Self pickup'],
        paymentMethods: ['Cash'],
        businessHours: '6 AM - 7 PM'
      }
    ];

    setVendors(sampleVendors);
  };

  const filteredVendors = vendors.filter(vendor => {
    const matchesSearch = vendor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         vendor.products.some(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'all' || 
                           vendor.products.some(p => p.subcategory === selectedCategory);
    
    return matchesSearch && matchesCategory;
  });

  const getMarketTrend = (price: number, basePrice: number) => {
    const diff = ((price - basePrice) / basePrice) * 100;
    if (diff > 5) return { trend: 'up', color: 'text-red-500', icon: TrendingUp };
    if (diff < -5) return { trend: 'down', color: 'text-green-500', icon: TrendingDown };
    return { trend: 'stable', color: 'text-gray-500', icon: TrendingUp };
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          {user.category.nameHindi} मार्केट
        </h1>
        <p className="text-gray-600">
          आपके आस-पास के विक्रेता और उनके भाव
        </p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow-sm border p-4 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Product या vendor का नाम search करें..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <select
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="all">सभी categories</option>
            {user.category.subcategories.map(sub => (
              <option key={sub.id} value={sub.id}>{sub.nameHindi}</option>
            ))}
          </select>

          <select
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            value={priceFilter}
            onChange={(e) => setPriceFilter(e.target.value as 'low' | 'high' | 'all')}
          >
            <option value="all">सभी prices</option>
            <option value="low">कम से ज्यादा</option>
            <option value="high">ज्यादा से कम</option>
          </select>
        </div>
      </div>

      {/* Vendors Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredVendors.map((vendor) => (
          <div key={vendor.id} className="vendor-card">
            {/* Vendor Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                  <span className="text-primary-600 font-semibold text-lg">
                    {vendor.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">{vendor.name}</h3>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <MapPin size={14} />
                    <span>{vendor.location}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <Star size={14} className="text-yellow-500" />
                    <span className="text-gray-600">{vendor.rating}</span>
                    <span className="text-gray-400">•</span>
                    <span className="text-gray-600">{vendor.experience} साल</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                {vendor.isOnline && <div className="status-online" />}
                <span className="text-xs text-gray-500">
                  {vendor.isOnline ? 'Online' : 'Offline'}
                </span>
              </div>
            </div>

            {/* Products */}
            <div className="space-y-3">
              {vendor.products.map((product) => {
                const basePrice = sampleProducts[user.category.id as keyof typeof sampleProducts]
                  ?.find(p => p.name === product.name)?.basePrice || product.price;
                const trend = getMarketTrend(product.price, basePrice);
                const TrendIcon = trend.icon;

                return (
                  <div key={product.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <h4 className="font-medium text-gray-800">{product.name}</h4>
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          product.quality === 'premium' ? 'bg-green-100 text-green-800' :
                          product.quality === 'standard' ? 'bg-blue-100 text-blue-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {product.quality}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">
                        Available: {product.quantity} {product.unit}
                      </p>
                    </div>
                    
                    <div className="text-right">
                      <div className="flex items-center space-x-1">
                        <span className="price-tag">₹{product.price}/{product.unit}</span>
                        <TrendIcon size={16} className={trend.color} />
                      </div>
                      <button
                        onClick={() => onStartNegotiation(vendor, product)}
                        className="mt-1 px-3 py-1 bg-primary-500 text-white text-xs rounded-full hover:bg-primary-600 transition-colors"
                        disabled={!vendor.isOnline}
                      >
                        {vendor.isOnline ? 'बात करें' : 'Offline'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Vendor Actions */}
            <div className="flex space-x-2 mt-4 pt-4 border-t border-gray-100">
              <button className="flex-1 flex items-center justify-center space-x-2 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <Phone size={16} />
                <span className="text-sm">Call</span>
              </button>
              <button className="flex-1 flex items-center justify-center space-x-2 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors">
                <MessageCircle size={16} />
                <span className="text-sm">Voice Chat</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredVendors.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">कोई vendor नहीं मिला</p>
          <p className="text-gray-400 text-sm mt-2">अपना search बदलकर try करें</p>
        </div>
      )}
    </div>
  );
}