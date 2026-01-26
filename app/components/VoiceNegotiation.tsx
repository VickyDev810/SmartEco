'use client';

import { useState, useEffect } from 'react';
import { VoiceEngine, AIResponseGenerator } from '../utils/voiceEngine';
import VoiceButton from './VoiceButton';
import { VendorProfile, Product, Deal, User } from '../types';
import { ArrowLeft, CheckCircle, XCircle, Clock, TrendingUp } from 'lucide-react';

interface VoiceNegotiationProps {
  vendor: VendorProfile;
  product: Product;
  customer: User;
  onDealComplete: (deal: Deal) => void;
  onBack: () => void;
}

interface NegotiationState {
  currentPrice: number;
  customerOffer?: number;
  vendorCounter?: number;
  status: 'initial' | 'negotiating' | 'confirming' | 'completed' | 'cancelled';
  messages: Array<{
    type: 'ai' | 'customer' | 'vendor';
    text: string;
    timestamp: Date;
    price?: number;
  }>;
}

export default function VoiceNegotiation({ 
  vendor, 
  product, 
  customer, 
  onDealComplete, 
  onBack 
}: VoiceNegotiationProps) {
  const [voiceEngine] = useState(() => new VoiceEngine());
  const [aiGenerator] = useState(() => new AIResponseGenerator());
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [negotiation, setNegotiation] = useState<NegotiationState>({
    currentPrice: product.price,
    status: 'initial',
    messages: []
  });

  useEffect(() => {
    // Start negotiation
    initializeNegotiation();
  }, []);

  const initializeNegotiation = async () => {
    const marketPrice = product.price;
    const priceRange = [marketPrice * 0.9, marketPrice * 1.1];
    
    const initialMessage = `नमस्ते! मैं ${vendor.name} और ${customer.name} के बीच बात करा रहा हूं। 
    ${product.name} का भाव ₹${product.price}/${product.unit} है। 
    आज मंडी में इसका average भाव ₹${Math.round(priceRange[0])}-₹${Math.round(priceRange[1])} है।
    ${customer.name} जी, आप कितनी quantity चाहते हैं?`;

    await speakMessage(initialMessage, 'ai');
    setNegotiation(prev => ({ ...prev, status: 'negotiating' }));
  };

  const speakMessage = async (message: string, type: 'ai' | 'customer' | 'vendor', price?: number) => {
    setIsSpeaking(true);
    
    const newMessage = {
      type,
      text: message,
      timestamp: new Date(),
      price
    };

    setNegotiation(prev => ({
      ...prev,
      messages: [...prev.messages, newMessage]
    }));

    try {
      await voiceEngine.speak(message, 'hindi');
    } catch (error) {
      console.error('Speech error:', error);
    } finally {
      setIsSpeaking(false);
    }
  };

  const handleVoiceInput = async (action: string) => {
    if (action === 'start_listening') {
      try {
        setIsListening(true);
        const transcript = await voiceEngine.startListening();
        await processCustomerInput(transcript);
      } catch (error) {
        console.error('Voice input error:', error);
        setIsListening(false);
      }
    } else if (action === 'stop_listening') {
      voiceEngine.stopListening();
      setIsListening(false);
    }
  };

  const processCustomerInput = async (transcript: string) => {
    setIsListening(false);
    
    // Add customer message
    setNegotiation(prev => ({
      ...prev,
      messages: [...prev.messages, {
        type: 'customer',
        text: transcript,
        timestamp: new Date()
      }]
    }));

    // Analyze customer input
    const analysis = analyzeCustomerInput(transcript);
    
    if (analysis.type === 'quantity_inquiry') {
      await handleQuantityInquiry(analysis.quantity);
    } else if (analysis.type === 'price_negotiation') {
      await handlePriceNegotiation(analysis.price);
    } else if (analysis.type === 'confirmation') {
      await handleConfirmation(analysis.confirmed);
    } else {
      await handleGeneralInquiry(transcript);
    }
  };

  const analyzeCustomerInput = (transcript: string) => {
    const lowerText = transcript.toLowerCase();
    
    // Quantity detection
    const quantityMatch = transcript.match(/(\d+)\s*(किलो|kg|quintal|क्विंटल|टन)/i);
    if (quantityMatch) {
      return {
        type: 'quantity_inquiry',
        quantity: parseInt(quantityMatch[1])
      };
    }

    // Price negotiation
    const priceMatch = transcript.match(/(\d+)\s*(रुपए|rupees|₹)/i);
    if (priceMatch || lowerText.includes('कम') || lowerText.includes('discount')) {
      return {
        type: 'price_negotiation',
        price: priceMatch ? parseInt(priceMatch[1]) : null
      };
    }

    // Confirmation
    if (lowerText.includes('हां') || lowerText.includes('ठीक') || lowerText.includes('yes')) {
      return { type: 'confirmation', confirmed: true };
    }
    
    if (lowerText.includes('नहीं') || lowerText.includes('no')) {
      return { type: 'confirmation', confirmed: false };
    }

    return { type: 'general_inquiry' };
  };

  const handleQuantityInquiry = async (quantity: number) => {
    const totalPrice = negotiation.currentPrice * quantity;
    const bulkDiscount = quantity > 50 ? 0.05 : 0; // 5% discount for bulk
    const discountedPrice = totalPrice * (1 - bulkDiscount);

    let response = `${quantity} ${product.unit} का total ₹${totalPrice} होगा।`;
    
    if (bulkDiscount > 0) {
      response += ` Bulk order के लिए 5% discount मिलेगा। Final price ₹${Math.round(discountedPrice)} होगी।`;
    }
    
    response += ` ${vendor.name} जी, क्या यह भाव ठीक है?`;

    await speakMessage(response, 'ai');
    
    // Simulate vendor response
    setTimeout(async () => {
      const vendorResponse = bulkDiscount > 0 
        ? `हां, bulk order के लिए ₹${Math.round(discountedPrice/quantity)}/${product.unit} ठीक है।`
        : `₹${negotiation.currentPrice}/${product.unit} final price है।`;
      
      await speakMessage(vendorResponse, 'vendor');
      
      const confirmationMessage = `${customer.name} जी, क्या आप इस भाव से सहमत हैं?`;
      await speakMessage(confirmationMessage, 'ai');
      
      setNegotiation(prev => ({ 
        ...prev, 
        status: 'confirming',
        customerOffer: Math.round(discountedPrice/quantity)
      }));
    }, 2000);
  };

  const handlePriceNegotiation = async (suggestedPrice: number | null) => {
    const currentPrice = negotiation.currentPrice;
    const minPrice = currentPrice * 0.85; // Vendor's minimum acceptable price
    
    if (suggestedPrice && suggestedPrice < minPrice) {
      const response = `₹${suggestedPrice} बहुत कम है। मंडी भाव ₹${currentPrice} है। कम से कम ₹${Math.round(minPrice)} में दे सकते हैं।`;
      await speakMessage(response, 'ai');
      
      setTimeout(async () => {
        const vendorResponse = `हां, ₹${Math.round(minPrice)} से कम नहीं दे सकता।`;
        await speakMessage(vendorResponse, 'vendor');
      }, 1500);
      
    } else if (suggestedPrice && suggestedPrice >= minPrice) {
      const response = `₹${suggestedPrice} reasonable लग रहा है। ${vendor.name} जी, क्या आप इस भाव में दे सकते हैं?`;
      await speakMessage(response, 'ai');
      
      setTimeout(async () => {
        const vendorResponse = `ठीक है, ₹${suggestedPrice} में दे देता हूं।`;
        await speakMessage(vendorResponse, 'vendor');
        
        setNegotiation(prev => ({ 
          ...prev, 
          currentPrice: suggestedPrice,
          status: 'confirming'
        }));
        
        const confirmationMessage = `बहुत बढ़िया! ₹${suggestedPrice}/${product.unit} पर deal confirm करें?`;
        await speakMessage(confirmationMessage, 'ai');
      }, 2000);
      
    } else {
      const response = `आप कितने में लेना चाहते हैं? मंडी भाव ₹${currentPrice} है।`;
      await speakMessage(response, 'ai');
    }
  };

  const handleConfirmation = async (confirmed: boolean) => {
    if (confirmed && negotiation.status === 'confirming') {
      const deal: Deal = {
        id: Date.now().toString(),
        vendorId: vendor.id,
        customerId: customer.id,
        product: product,
        quantity: 50, // Default quantity, should be extracted from conversation
        agreedPrice: negotiation.currentPrice,
        status: 'confirmed',
        messages: [],
        createdAt: new Date(),
        confirmedAt: new Date()
      };

      const successMessage = `बहुत बढ़िया! Deal confirm हो गई। ₹${negotiation.currentPrice}/${product.unit} पर। 
      ${vendor.name} जी से contact details share कर रहा हूं।`;
      
      await speakMessage(successMessage, 'ai');
      
      setNegotiation(prev => ({ ...prev, status: 'completed' }));
      
      setTimeout(() => {
        onDealComplete(deal);
      }, 3000);
      
    } else if (!confirmed) {
      const response = `कोई बात नहीं। कोई और भाव suggest करना चाहते हैं?`;
      await speakMessage(response, 'ai');
      
      setNegotiation(prev => ({ ...prev, status: 'negotiating' }));
    }
  };

  const handleGeneralInquiry = async (transcript: string) => {
    const response = `मैं आपकी बात समझने की कोशिश कर रहा हूं। कृपया quantity या price के बारे में बताएं।`;
    await speakMessage(response, 'ai');
  };

  const getStatusColor = () => {
    switch (negotiation.status) {
      case 'negotiating': return 'text-blue-600';
      case 'confirming': return 'text-yellow-600';
      case 'completed': return 'text-green-600';
      case 'cancelled': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getStatusIcon = () => {
    switch (negotiation.status) {
      case 'negotiating': return TrendingUp;
      case 'confirming': return Clock;
      case 'completed': return CheckCircle;
      case 'cancelled': return XCircle;
      default: return Clock;
    }
  };

  const StatusIcon = getStatusIcon();

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-800"
        >
          <ArrowLeft size={20} />
          <span>Back to Marketplace</span>
        </button>
        
        <div className={`flex items-center space-x-2 ${getStatusColor()}`}>
          <StatusIcon size={20} />
          <span className="font-medium capitalize">{negotiation.status}</span>
        </div>
      </div>

      {/* Deal Summary */}
      <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h3 className="font-semibold text-gray-800 mb-2">Product</h3>
            <p className="text-lg">{product.name}</p>
            <p className="text-sm text-gray-600">Quality: {product.quality}</p>
          </div>
          
          <div>
            <h3 className="font-semibold text-gray-800 mb-2">Vendor</h3>
            <p className="text-lg">{vendor.name}</p>
            <p className="text-sm text-gray-600">{vendor.location}</p>
          </div>
          
          <div>
            <h3 className="font-semibold text-gray-800 mb-2">Current Price</h3>
            <p className="text-2xl font-bold text-mandi-green">
              ₹{negotiation.currentPrice}/{product.unit}
            </p>
            <p className="text-sm text-gray-600">
              Original: ₹{product.price}/{product.unit}
            </p>
          </div>
        </div>
      </div>

      {/* Conversation */}
      <div className="bg-white rounded-lg shadow-sm border p-4 mb-6 max-h-96 overflow-y-auto">
        <h3 className="font-semibold text-gray-800 mb-4">Negotiation Chat</h3>
        
        <div className="space-y-3">
          {negotiation.messages.map((message, index) => (
            <div key={index} className={`${
              message.type === 'customer' ? 'text-right' : 'text-left'
            }`}>
              <div className={`inline-block max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                message.type === 'customer' 
                  ? 'bg-primary-500 text-white' 
                  : message.type === 'vendor'
                  ? 'bg-mandi-green text-white'
                  : 'bg-gray-100 text-gray-800'
              }`}>
                <div className="text-xs opacity-75 mb-1">
                  {message.type === 'ai' ? 'AI Assistant' : 
                   message.type === 'vendor' ? vendor.name : customer.name}
                </div>
                <div>{message.text}</div>
                {message.price && (
                  <div className="text-xs mt-1 font-semibold">
                    Price: ₹{message.price}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Voice Controls */}
      <div className="text-center">
        <VoiceButton
          onVoiceInput={handleVoiceInput}
          onSpeakResponse={() => {}}
          isListening={isListening}
          isSpeaking={isSpeaking}
          disabled={negotiation.status === 'completed' || negotiation.status === 'cancelled'}
        />
        
        {negotiation.status === 'completed' && (
          <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
            <CheckCircle className="mx-auto text-green-500 mb-2" size={32} />
            <p className="text-green-800 font-medium">Deal Successfully Completed!</p>
            <p className="text-green-600 text-sm">Contact details will be shared shortly.</p>
          </div>
        )}
      </div>
    </div>
  );
}