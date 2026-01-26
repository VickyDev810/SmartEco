import { TradeCategory } from '../types';

export const tradeCategories: TradeCategory[] = [
  {
    id: 'agriculture',
    name: 'Agriculture',
    nameHindi: 'कृषि',
    icon: '🌾',
    subcategories: [
      {
        id: 'crops',
        name: 'Crops',
        nameHindi: 'फसलें',
        priceFactors: ['season', 'weather', 'quality', 'quantity']
      },
      {
        id: 'vegetables',
        name: 'Vegetables',
        nameHindi: 'सब्जियां',
        priceFactors: ['freshness', 'season', 'demand', 'transport']
      },
      {
        id: 'fruits',
        name: 'Fruits',
        nameHindi: 'फल',
        priceFactors: ['ripeness', 'season', 'variety', 'storage']
      },
      {
        id: 'dairy',
        name: 'Dairy',
        nameHindi: 'डेयरी',
        priceFactors: ['freshness', 'fat_content', 'organic', 'packaging']
      }
    ]
  },
  {
    id: 'handicrafts',
    name: 'Handicrafts',
    nameHindi: 'हस्तशिल्प',
    icon: '🎨',
    subcategories: [
      {
        id: 'textiles',
        name: 'Textiles',
        nameHindi: 'वस्त्र',
        priceFactors: ['material', 'design_complexity', 'time_to_make', 'artisan_skill']
      },
      {
        id: 'pottery',
        name: 'Pottery',
        nameHindi: 'मिट्टी के बर्तन',
        priceFactors: ['clay_quality', 'size', 'design', 'firing_technique']
      },
      {
        id: 'jewelry',
        name: 'Jewelry',
        nameHindi: 'गहने',
        priceFactors: ['metal_weight', 'metal_purity', 'stones', 'craftsmanship']
      },
      {
        id: 'woodwork',
        name: 'Woodwork',
        nameHindi: 'लकड़ी का काम',
        priceFactors: ['wood_type', 'size', 'complexity', 'finish_quality']
      }
    ]
  },
  {
    id: 'services',
    name: 'Services',
    nameHindi: 'सेवाएं',
    icon: '🔧',
    subcategories: [
      {
        id: 'repair',
        name: 'Repair Services',
        nameHindi: 'मरम्मत सेवाएं',
        priceFactors: ['skill_level', 'time_required', 'parts_cost', 'urgency']
      },
      {
        id: 'transport',
        name: 'Transport',
        nameHindi: 'परिवहन',
        priceFactors: ['distance', 'vehicle_type', 'fuel_cost', 'loading_time']
      },
      {
        id: 'construction',
        name: 'Construction',
        nameHindi: 'निर्माण',
        priceFactors: ['material_cost', 'labor_time', 'skill_level', 'project_size']
      },
      {
        id: 'personal',
        name: 'Personal Services',
        nameHindi: 'व्यक्तिगत सेवाएं',
        priceFactors: ['time_duration', 'skill_required', 'materials', 'location']
      }
    ]
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing',
    nameHindi: 'निर्माण',
    icon: '🏭',
    subcategories: [
      {
        id: 'food_processing',
        name: 'Food Processing',
        nameHindi: 'खाद्य प्रसंस्करण',
        priceFactors: ['raw_material', 'processing_time', 'packaging', 'shelf_life']
      },
      {
        id: 'small_scale',
        name: 'Small Scale',
        nameHindi: 'लघु उद्योग',
        priceFactors: ['material_cost', 'production_time', 'quality', 'batch_size']
      }
    ]
  },
  {
    id: 'retail',
    name: 'Retail',
    nameHindi: 'खुदरा',
    icon: '🏪',
    subcategories: [
      {
        id: 'general_store',
        name: 'General Store',
        nameHindi: 'जनरल स्टोर',
        priceFactors: ['wholesale_price', 'margin', 'demand', 'competition']
      },
      {
        id: 'electronics',
        name: 'Electronics',
        nameHindi: 'इलेक्ट्रॉनिक्स',
        priceFactors: ['brand', 'warranty', 'features', 'market_price']
      }
    ]
  }
];

export const sampleProducts = {
  agriculture: [
    { name: 'Tomato', nameHindi: 'टमाटर', unit: 'kg', basePrice: 25 },
    { name: 'Onion', nameHindi: 'प्याज', unit: 'kg', basePrice: 30 },
    { name: 'Potato', nameHindi: 'आलू', unit: 'kg', basePrice: 20 },
    { name: 'Wheat', nameHindi: 'गेहूं', unit: 'quintal', basePrice: 2200 },
    { name: 'Rice', nameHindi: 'चावल', unit: 'kg', basePrice: 45 }
  ],
  handicrafts: [
    { name: 'Cotton Saree', nameHindi: 'सूती साड़ी', unit: 'piece', basePrice: 800 },
    { name: 'Silver Bracelet', nameHindi: 'चांदी का कड़ा', unit: 'piece', basePrice: 2500 },
    { name: 'Wooden Chair', nameHindi: 'लकड़ी की कुर्सी', unit: 'piece', basePrice: 1200 },
    { name: 'Clay Pot', nameHindi: 'मिट्टी का घड़ा', unit: 'piece', basePrice: 150 }
  ],
  services: [
    { name: 'Mobile Repair', nameHindi: 'मोबाइल रिपेयर', unit: 'service', basePrice: 300 },
    { name: 'AC Repair', nameHindi: 'AC रिपेयर', unit: 'service', basePrice: 500 },
    { name: 'Goods Transport', nameHindi: 'माल परिवहन', unit: 'trip', basePrice: 800 },
    { name: 'House Painting', nameHindi: 'घर की पेंटिंग', unit: 'sqft', basePrice: 15 }
  ]
};