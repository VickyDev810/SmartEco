export interface Language {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
  rtl?: boolean;
}

export const supportedLanguages: Language[] = [
  { code: 'hi', name: 'Hindi', nativeName: 'हिंदी', flag: '🇮🇳' },
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', flag: '🇧🇩' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', flag: '🇮🇳' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी', flag: '🇮🇳' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', flag: '🇮🇳' },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી', flag: '🇮🇳' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', flag: '🇮🇳' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം', flag: '🇮🇳' },
  { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', flag: '🇮🇳' },
  { code: 'or', name: 'Odia', nativeName: 'ଓଡ଼ିଆ', flag: '🇮🇳' },
  { code: 'as', name: 'Assamese', nativeName: 'অসমীয়া', flag: '🇮🇳' },
  { code: 'ur', name: 'Urdu', nativeName: 'اردو', flag: '🇵🇰', rtl: true },
  { code: 'ne', name: 'Nepali', nativeName: 'नेपाली', flag: '🇳🇵' },
  { code: 'si', name: 'Sinhala', nativeName: 'සිංහල', flag: '🇱🇰' },
  { code: 'my', name: 'Myanmar', nativeName: 'မြန်မာ', flag: '🇲🇲' }
];

export const translations = {
  hi: {
    selectLanguage: 'अपनी भाषा चुनें',
    subtitle: 'स्मार्ट इको में आपका स्वागत है',
    description: 'AI-powered व्यापारिक प्लेटफॉर्म जो स्थानीय विक्रेताओं को सशक्त बनाता है',
    continue: 'जारी रखें',
    whoAreYou: 'आप कौन हैं?',
    vendor: 'मैं बेचता हूं',
    customer: 'मैं खरीदता हूं',
    vendorSubtitle: 'विक्रेता',
    customerSubtitle: 'ग्राहक',
    features: {
      voice: 'आवाज़ से व्यापार',
      multilingual: 'बहुभाषी समर्थन',
      pricing: 'स्मार्ट मूल्य निर्धारण'
    },
    categoryQuestion: {
      vendor: 'आप कौन सा व्यापार करते हैं?',
      customer: 'आप क्या खरीदना चाहते हैं?'
    },
    categorySubtitle: {
      vendor: 'अपना व्यापार category चुनें और AI के साथ अपना business बढ़ाएं',
      customer: 'अपनी जरूरत की category चुनें और best deals पाएं'
    },
    voiceCommand: 'या voice button दबाकर बोलें',
    examples: 'उदाहरण:',
    more: 'और',
    categories: 'Categories',
    languages: 'Languages',
    aiPowered: 'AI Powered',
    voiceFirst: 'Voice First',
    secureTransactions: 'सुरक्षित लेनदेन',
    indianLanguages: 'भारतीय भाषाएं',
    poweredIntelligence: 'संचालित बुद्धिमत्ता',
    empoweringMarkets: 'अत्याधुनिक AI तकनीक के साथ भारत के स्थानीय बाजारों को सशक्त बनाना',
    makingTrade: 'सभी के लिए व्यापार को अधिक समावेशी, पारदर्शी और कुशल बनाना'
  },
  en: {
    selectLanguage: 'Select Your Language',
    subtitle: 'Welcome to SmartEco',
    description: 'AI-powered trade platform empowering local vendors',
    continue: 'Continue',
    whoAreYou: 'Who are you?',
    vendor: 'I Sell',
    customer: 'I Buy',
    vendorSubtitle: 'Vendor',
    customerSubtitle: 'Customer',
    features: {
      voice: 'Voice-First Trading',
      multilingual: 'Multilingual Support',
      pricing: 'Smart Pricing'
    },
    categoryQuestion: {
      vendor: 'What business do you do?',
      customer: 'What do you want to buy?'
    },
    categorySubtitle: {
      vendor: 'Choose your business category and grow with AI',
      customer: 'Choose your category and get the best deals'
    },
    voiceCommand: 'Or press voice button and speak',
    examples: 'Examples:',
    more: 'more',
    categories: 'Categories',
    languages: 'Languages',
    aiPowered: 'AI Powered',
    voiceFirst: 'Voice First',
    secureTransactions: 'Secure Transactions',
    indianLanguages: 'Indian Languages',
    poweredIntelligence: 'Powered Intelligence',
    empoweringMarkets: 'Empowering India\'s local markets with cutting-edge AI technology',
    makingTrade: 'Making trade more inclusive, transparent, and efficient for everyone'
  },
  bn: {
    selectLanguage: 'আপনার ভাষা নির্বাচন করুন',
    subtitle: 'স্মার্ট ইকোতে স্বাগতম',
    description: 'AI-চালিত ব্যবসায়িক প্ল্যাটফর্ম যা স্থানীয় বিক্রেতাদের ক্ষমতায়ন করে',
    continue: 'চালিয়ে যান',
    whoAreYou: 'আপনি কে?',
    vendor: 'আমি বিক্রি করি',
    customer: 'আমি কিনি',
    vendorSubtitle: 'বিক্রেতা',
    customerSubtitle: 'ক্রেতা',
    features: {
      voice: 'ভয়েস-ফার্স্ট ট্রেডিং',
      multilingual: 'বহুভাষিক সহায়তা',
      pricing: 'স্মার্ট মূল্য নির্ধারণ'
    },
    categoryQuestion: {
      vendor: 'আপনি কি ব্যবসা করেন?',
      customer: 'আপনি কি কিনতে চান?'
    },
    categorySubtitle: {
      vendor: 'আপনার ব্যবসার বিভাগ চয়ন করুন এবং AI দিয়ে বৃদ্ধি করুন',
      customer: 'আপনার বিভাগ চয়ন করুন এবং সেরা ডিল পান'
    },
    voiceCommand: 'অথবা ভয়েস বোতাম টিপুন এবং বলুন',
    examples: 'উদাহরণ:',
    more: 'আরও',
    categories: 'বিভাগ',
    languages: 'ভাষা',
    aiPowered: 'AI চালিত',
    voiceFirst: 'ভয়েস ফার্স্ট',
    secureTransactions: 'নিরাপদ লেনদেন',
    indianLanguages: 'ভারতীয় ভাষা',
    poweredIntelligence: 'চালিত বুদ্ধিমত্তা',
    empoweringMarkets: 'অত্যাধুনিক AI প্রযুক্তি দিয়ে ভারতের স্থানীয় বাজার ক্ষমতায়ন',
    makingTrade: 'সবার জন্য বাণিজ্য আরও অন্তর্ভুক্তিমূলক, স্বচ্ছ এবং দক্ষ করা'
  },
  te: {
    selectLanguage: 'మీ భాషను ఎంచుకోండి',
    subtitle: 'స్మార్ట్ ఎకోకు స్వాగతం',
    description: 'స్థానిక విక్రేతలను శక్తివంతం చేసే AI-ఆధారిత వాణిజ్య వేదిక',
    continue: 'కొనసాగించు',
    whoAreYou: 'మీరు ఎవరు?',
    vendor: 'నేను అమ్ముతాను',
    customer: 'నేను కొంటాను',
    vendorSubtitle: 'విక్రేత',
    customerSubtitle: 'కస్టమర్',
    features: {
      voice: 'వాయిస్-ఫస్ట్ ట్రేడింగ్',
      multilingual: 'బహుభాషా మద్దతు',
      pricing: 'స్మార్ట్ ప్రైసింగ్'
    },
    categoryQuestion: {
      vendor: 'మీరు ఏ వ్యాపారం చేస్తారు?',
      customer: 'మీరు ఏమి కొనాలనుకుంటున్నారు?'
    },
    categorySubtitle: {
      vendor: 'మీ వ్యాపార వర్గాన్ని ఎంచుకోండి మరియు AI తో పెరగండి',
      customer: 'మీ వర్గాన్ని ఎంచుకోండి మరియు ఉత్తమ ఒప్పందాలను పొందండి'
    },
    voiceCommand: 'లేదా వాయిస్ బటన్ నొక్కి మాట్లాడండి',
    examples: 'ఉదాహరణలు:',
    more: 'మరిన్ని',
    categories: 'వర్గాలు',
    languages: 'భాషలు',
    aiPowered: 'AI శక్తితో',
    voiceFirst: 'వాయిస్ ఫస్ట్',
    secureTransactions: 'సురక్షిత లావాదేవీలు',
    indianLanguages: 'భారతీయ భాషలు',
    poweredIntelligence: 'శక్తివంతమైన తెలివితేటలు',
    empoweringMarkets: 'అత్యాధునిక AI సాంకేతికతతో భారతదేశ స్థానిక మార్కెట్లను శక్తివంతం చేయడం',
    makingTrade: 'అందరికీ వాణిజ్యాన్ని మరింత సమ్మిళితంగా, పారదర్శకంగా మరియు సమర్థవంతంగా చేయడం'
  },
  mr: {
    selectLanguage: 'तुमची भाषा निवडा',
    subtitle: 'स्मार्ट इकोमध्ये आपले स्वागत आहे',
    description: 'स्थानिक विक्रेत्यांना सक्षम करणारे AI-आधारित व्यापार व्यासपीठ',
    continue: 'सुरू ठेवा',
    whoAreYou: 'तुम्ही कोण आहात?',
    vendor: 'मी विकतो',
    customer: 'मी खरेदी करतो',
    vendorSubtitle: 'विक्रेता',
    customerSubtitle: 'ग्राहक',
    features: {
      voice: 'आवाज-प्रथम व्यापार',
      multilingual: 'बहुभाषिक समर्थन',
      pricing: 'स्मार्ट किंमत'
    },
    categoryQuestion: {
      vendor: 'तुम्ही कोणता व्यवसाय करता?',
      customer: 'तुम्हाला काय खरेदी करायचे आहे?'
    },
    categorySubtitle: {
      vendor: 'तुमची व्यवसाय श्रेणी निवडा आणि AI सह वाढा',
      customer: 'तुमची श्रेणी निवडा आणि सर्वोत्तम सौदे मिळवा'
    },
    voiceCommand: 'किंवा आवाज बटण दाबा आणि बोला',
    examples: 'उदाहरणे:',
    more: 'अधिक',
    categories: 'श्रेण्या',
    languages: 'भाषा',
    aiPowered: 'AI चालित',
    voiceFirst: 'आवाज प्रथम',
    secureTransactions: 'सुरक्षित व्यवहार',
    indianLanguages: 'भारतीय भाषा',
    poweredIntelligence: 'चालित बुद्धिमत्ता',
    empoweringMarkets: 'अत्याधुनिक AI तंत्रज्ञानासह भारताच्या स्थानिक बाजारपेठांना सक्षम करणे',
    makingTrade: 'सर्वांसाठी व्यापार अधिक समावेशक, पारदर्शक आणि कार्यक्षम बनवणे'
  },
  ta: {
    selectLanguage: 'உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்',
    subtitle: 'ஸ்மார்ட் ஈகோவிற்கு வரவேற்கிறோம்',
    description: 'உள்ளூர் விற்பனையாளர்களை மேம்படுத்தும் AI-இயங்கும் வர்த்தக தளம்',
    continue: 'தொடரவும்',
    whoAreYou: 'நீங்கள் யார்?',
    vendor: 'நான் விற்கிறேன்',
    customer: 'நான் வாங்குகிறேன்',
    vendorSubtitle: 'விற்பனையாளர்',
    customerSubtitle: 'வாடிக்கையாளர்',
    features: {
      voice: 'குரல்-முதல் வர்த்தகம்',
      multilingual: 'பல மொழி ஆதரவு',
      pricing: 'ஸ்மார்ட் விலை நிர்ணயம்'
    },
    categoryQuestion: {
      vendor: 'நீங்கள் என்ன வணிகம் செய்கிறீர்கள்?',
      customer: 'நீங்கள் என்ன வாங்க விரும்புகிறீர்கள்?'
    },
    categorySubtitle: {
      vendor: 'உங்கள் வணிக வகையைத் தேர்ந்தெடுத்து AI உடன் வளருங்கள்',
      customer: 'உங்கள் வகையைத் தேர்ந்தெடுத்து சிறந்த ஒப்பந்தங்களைப் பெறுங்கள்'
    },
    voiceCommand: 'அல்லது குரல் பொத்தானை அழுத்தி பேசுங்கள்',
    examples: 'எடுத்துக்காட்டுகள்:',
    more: 'மேலும்',
    categories: 'வகைகள்',
    languages: 'மொழிகள்',
    aiPowered: 'AI இயக்கப்படுகிறது',
    voiceFirst: 'குரல் முதல்',
    secureTransactions: 'பாதுகாப்பான பரிவர்த்தனைகள்',
    indianLanguages: 'இந்திய மொழிகள்',
    poweredIntelligence: 'இயக்கப்படும் நுண்ணறிவு',
    empoweringMarkets: 'அதிநவீன AI தொழில்நுட்பத்துடன் இந்தியாவின் உள்ளூர் சந்தைகளை மேம்படுத்துதல்',
    makingTrade: 'அனைவருக்கும் வர்த்தகத்தை மேலும் உள்ளடக்கியதாகவும், வெளிப்படையாகவும், திறமையாகவும் செய்தல்'
  },
  gu: {
    selectLanguage: 'તમારી ભાષા પસંદ કરો',
    subtitle: 'સ્માર્ટ ઇકોમાં આપનું સ્વાગત છે',
    description: 'સ્થાનિક વિક્રેતાઓને સશક્ત બનાવતું AI-આધારિત વેપાર પ્લેટફોર્મ',
    continue: 'ચાલુ રાખો',
    whoAreYou: 'તમે કોણ છો?',
    vendor: 'હું વેચું છું',
    customer: 'હું ખરીદું છું',
    vendorSubtitle: 'વિક્રેતા',
    customerSubtitle: 'ગ્રાહક',
    features: {
      voice: 'વૉઇસ-ફર્સ્ટ ટ્રેડિંગ',
      multilingual: 'બહુભાષી સપોર્ટ',
      pricing: 'સ્માર્ટ પ્રાઇસિંગ'
    },
    categoryQuestion: {
      vendor: 'તમે કયો વ્યવસાય કરો છો?',
      customer: 'તમે શું ખરીદવા માંગો છો?'
    },
    categorySubtitle: {
      vendor: 'તમારી વ્યવસાય શ્રેણી પસંદ કરો અને AI સાથે વધો',
      customer: 'તમારી શ્રેણી પસંદ કરો અને શ્રેષ્ઠ સોદા મેળવો'
    },
    voiceCommand: 'અથવા વૉઇસ બટન દબાવો અને બોલો',
    examples: 'ઉદાહરણો:',
    more: 'વધુ',
    categories: 'શ્રેણીઓ',
    languages: 'ભાષાઓ',
    aiPowered: 'AI સંચાલિત',
    voiceFirst: 'વૉઇસ ફર્સ્ટ',
    secureTransactions: 'સુરક્ષિત વ્યવહારો',
    indianLanguages: 'ભારતીય ભાષાઓ',
    poweredIntelligence: 'સંચાલિત બુદ્ધિ',
    empoweringMarkets: 'અત્યાધુનિક AI ટેકનોલોજી સાથે ભારતના સ્થાનિક બજારોને સશક્ત બનાવવું',
    makingTrade: 'દરેક માટે વેપારને વધુ સમાવેશી, પારદર્શક અને કાર્યક્ષમ બનાવવો'
  }
};

export function getTranslation(languageCode: string, key: string): string {
  const keys = key.split('.');
  let value: any = translations[languageCode as keyof typeof translations] || translations.en;
  
  for (const k of keys) {
    value = value?.[k];
  }
  
  return value || key;
}