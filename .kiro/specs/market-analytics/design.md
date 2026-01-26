# Design Document: Market Analytics

## Overview

The Market Analytics system provides voice-first, multilingual market intelligence for local vendors on the SmartEco platform. The system aggregates data from multiple sources (platform transactions, APMC, eNAM), analyzes trends using Google Gemini AI, and delivers actionable insights through voice and visual interfaces optimized for low-literacy users.

The architecture follows a layered approach:
- **Data Layer**: Aggregates and normalizes market data from multiple sources
- **Analysis Layer**: Processes data to generate insights, forecasts, and recommendations
- **Interface Layer**: Delivers insights through voice and visual channels in multiple languages
- **Integration Layer**: Connects with existing platform features (marketplace, negotiation)

## Architecture

### System Components

```mermaid
graph TB
    subgraph "Interface Layer"
        VI[Voice Interface]
        UI[Visual Dashboard]
        AL[Alert System]
    end
    
    subgraph "Analysis Layer"
        PIE[Price Intelligence Engine]
        DF[Demand Forecaster]
        CA[Competition Analyzer]
        GA[Gemini Analyzer]
    end
    
    subgraph "Data Layer"
        MDA[Market Data Aggregator]
        HT[Historical Tracker]
        Cache[Offline Cache]
    end
    
    subgraph "External Sources"
        APMC[APMC API]
        ENAM[eNAM API]
        PD[Platform Data]
    end
    
    VI --> GA
    UI --> PIE
    UI --> DF
    UI --> CA
    AL --> PIE
    
    PIE --> MDA
    DF --> MDA
    CA --> MDA
    GA --> MDA
    
    MDA --> APMC
    MDA --> ENAM
    MDA --> PD
    MDA --> HT
    
    HT --> Cache
    
    PIE --> HT
    DF --> HT
```

### Data Flow

1. **Data Collection**: Market_Data_Aggregator fetches data from APMC, eNAM, and platform transactions daily
2. **Normalization**: Raw data is transformed into consistent MarketData format
3. **Storage**: Historical_Tracker stores normalized data with timestamps
4. **Analysis**: Analysis components (PIE, DF, CA) query data and generate insights
5. **Delivery**: Insights are delivered through Voice_Interface or Visual Dashboard
6. **Caching**: Recent data is cached for offline access

### Technology Stack

- **Frontend**: Next.js 14, React, TypeScript, TailwindCSS
- **Voice**: Web Speech API (SpeechRecognition, SpeechSynthesis)
- **AI**: Google Gemini API for NLP and market analysis
- **Storage**: Browser IndexedDB for offline cache, Server-side database for historical data
- **PWA**: Service Workers for offline capability
- **APIs**: REST endpoints for APMC and eNAM integration

## Components and Interfaces

### 1. Market Data Aggregator

**Purpose**: Collects and normalizes market data from multiple sources

**Interface**:
```typescript
interface MarketDataAggregator {
  // Fetch data from all sources for a product
  fetchMarketData(product: string, region: string): Promise<MarketData[]>
  
  // Fetch from specific source
  fetchAPMCData(product: string, region: string): Promise<RawAPMCData>
  fetchENAMData(product: string, region: string): Promise<RawENAMData>
  fetchPlatformData(product: string, region: string): Promise<Transaction[]>
  
  // Normalize data to common format
  normalizeData(rawData: RawMarketData, source: DataSource): MarketData
  
  // Aggregate multiple sources
  aggregateData(dataPoints: MarketData[]): AggregatedMarketData
}

interface RawAPMCData {
  commodity: string
  market: string
  arrival: number
  minPrice: number
  maxPrice: number
  modalPrice: number
  date: string
}

interface RawENAMData {
  commodity: string
  state: string
  district: string
  market: string
  minPrice: number
  maxPrice: number
  modalPrice: number
  priceDate: string
}

interface AggregatedMarketData extends MarketData {
  sources: DataSource[]
  confidence: 'high' | 'medium' | 'low'
  dataPoints: number
}

type DataSource = 'apmc' | 'enam' | 'platform'
```

**Key Behaviors**:
- Fetches data from APMC and eNAM APIs daily at 6 AM IST
- Implements exponential backoff for API failures (1s, 2s, 4s, 8s, 16s)
- Caches API responses for 24 hours
- Normalizes different price units (per kg, per quintal, per piece) to standard units
- Calculates confidence based on data freshness and source count

### 2. Price Intelligence Engine

**Purpose**: Analyzes market data and generates fair price recommendations

**Interface**:
```typescript
interface PriceIntelligenceEngine {
  // Get current market price for a product
  getCurrentPrice(product: Product, region: string): Promise<PriceIntelligence>
  
  // Calculate fair price recommendations
  calculateFairPrice(
    product: Product,
    marketData: AggregatedMarketData,
    vendorCosts?: VendorCosts
  ): FairPriceRecommendation
  
  // Detect price anomalies
  detectAnomalies(
    currentPrice: number,
    historicalData: MarketData[]
  ): PriceAnomaly | null
  
  // Apply category-specific factors
  applyCategoryFactors(
    basePrice: number,
    product: Product,
    factors: PriceFactor[]
  ): number
}

interface PriceIntelligence {
  product: string
  region: string
  averagePrice: number
  priceRange: { min: number; max: number }
  trend: 'rising' | 'falling' | 'stable'
  lastUpdated: Date
  confidence: 'high' | 'medium' | 'low'
}

interface FairPriceRecommendation {
  competitive: PricePoint  // Lower margin, higher competitiveness
  recommended: PricePoint  // Balanced approach
  premium: PricePoint      // Higher margin, premium positioning
  marketPosition: 'below' | 'at' | 'above'
}

interface PricePoint {
  price: number
  margin: number
  marginPercentage: number
  rationale: string
}

interface PriceAnomaly {
  type: 'spike' | 'drop'
  severity: 'minor' | 'moderate' | 'severe'
  currentPrice: number
  expectedPrice: number
  deviation: number
  deviationPercentage: number
}

interface VendorCosts {
  production: number
  transport: number
  overhead: number
}

interface PriceFactor {
  name: string
  weight: number  // 0-1
  value: number   // 0-1 (normalized)
}
```

**Key Behaviors**:
- Calculates 7-day moving average for baseline price
- Applies quality multiplier: above average (+5-15%), below average (-5-15%)
- Applies competition multiplier: low competition (+10-20%), high competition (-5-10%)
- Applies seasonal multiplier based on product seasonality
- Detects anomalies when deviation > 20% from 7-day average
- Generates three price points with different margin targets (competitive: 10-15%, recommended: 20-25%, premium: 30-40%)

### 3. Demand Forecaster

**Purpose**: Predicts future demand based on historical patterns and external factors

**Interface**:
```typescript
interface DemandForecaster {
  // Generate demand forecast
  forecastDemand(
    product: Product,
    region: string,
    periods: number[]
  ): Promise<DemandForecast[]>
  
  // Analyze seasonal patterns
  analyzeSeasonality(
    product: Product,
    historicalData: MarketData[]
  ): SeasonalPattern
  
  // Get festival impact
  getFestivalImpact(
    product: Product,
    festival: Festival,
    daysUntil: number
  ): FestivalImpact
  
  // Calculate confidence level
  calculateConfidence(
    historicalDataPoints: number,
    variance: number
  ): 'high' | 'medium' | 'low'
}

interface DemandForecast {
  period: number  // days ahead
  demandLevel: 'very_low' | 'low' | 'medium' | 'high' | 'very_high'
  demandScore: number  // 0-100
  change: number  // percentage change from current
  confidence: 'high' | 'medium' | 'low'
  factors: DemandFactor[]
}

interface SeasonalPattern {
  isPeakSeason: boolean
  peakMonths: number[]
  offPeakMonths: number[]
  seasonalityStrength: number  // 0-1
}

interface Festival {
  name: string
  date: Date
  region: string[]
  impactCategories: string[]
}

interface FestivalImpact {
  festival: string
  expectedIncrease: number  // percentage
  peakDay: number  // days before festival
  duration: number  // days of impact
}

interface DemandFactor {
  name: string
  impact: 'positive' | 'negative' | 'neutral'
  weight: number
}
```

**Key Behaviors**:
- Uses 90-day historical data for baseline demand calculation
- Applies moving average smoothing to reduce noise
- Identifies seasonal patterns using year-over-year comparison
- Maintains festival calendar with impact data for major Indian festivals
- Adjusts predictions for monsoon season (June-September) for agricultural products
- Calculates confidence: high (>60 data points, variance <20%), medium (30-60 points, variance 20-40%), low (<30 points or variance >40%)
- Classifies demand changes: very_high (>50% increase), high (30-50%), medium (-30% to +30%), low (-50% to -30%), very_low (<-50%)

### 4. Competition Analyzer

**Purpose**: Evaluates competitive landscape for vendors

**Interface**:
```typescript
interface CompetitionAnalyzer {
  // Analyze competition for a product
  analyzeCompetition(
    product: Product,
    region: string,
    vendor: Vendor
  ): Promise<CompetitionAnalysis>
  
  // Get competitor pricing
  getCompetitorPricing(
    product: Product,
    region: string
  ): CompetitorPricing
  
  // Calculate vendor position
  calculateMarketPosition(
    vendorPrice: number,
    marketData: AggregatedMarketData
  ): MarketPosition
}

interface CompetitionAnalysis {
  competitorCount: number
  competitionLevel: 'low' | 'medium' | 'high'
  vendorPosition: MarketPosition
  competitorPricing: CompetitorPricing
  recommendations: string[]
}

interface CompetitorPricing {
  averagePrice: number
  lowestPrice: number
  highestPrice: number
  priceDistribution: PriceDistribution
}

interface PriceDistribution {
  below: number     // percentage of competitors below average
  average: number   // percentage at average
  above: number     // percentage above average
}

interface MarketPosition {
  position: 'below_market' | 'at_market' | 'above_market'
  percentile: number  // 0-100
  priceGap: number    // difference from average
}
```

**Key Behaviors**:
- Queries platform database for active vendors selling same product in region
- Classifies competition: low (0-5 vendors), medium (6-15), high (16+)
- Calculates vendor position: below_market (<-10% from average), at_market (-10% to +10%), above_market (>+10%)
- Generates recommendations based on position and competition level
- Tracks competition changes and triggers alerts for >25% change

### 5. Voice Interface

**Purpose**: Enables voice-based queries and responses in multiple Indian languages

**Interface**:
```typescript
interface VoiceInterface {
  // Start listening for voice input
  startListening(language: string): Promise<void>
  
  // Stop listening
  stopListening(): void
  
  // Process voice query
  processVoiceQuery(
    transcript: string,
    language: string
  ): Promise<VoiceResponse>
  
  // Speak response
  speak(text: string, language: string): Promise<void>
  
  // Get supported languages
  getSupportedLanguages(): Language[]
}

interface VoiceResponse {
  intent: QueryIntent
  parameters: QueryParameters
  response: string
  data: any
}

type QueryIntent = 
  | 'price_query'
  | 'demand_forecast'
  | 'competition_analysis'
  | 'historical_trend'
  | 'price_recommendation'

interface QueryParameters {
  product?: string
  region?: string
  timeframe?: string
  category?: string
}

interface Language {
  code: string
  name: string
  nativeName: string
  voiceSupported: boolean
}
```

**Key Behaviors**:
- Uses Web Speech API for speech recognition and synthesis
- Supports 10 Indian languages: Hindi (hi-IN), Bengali (bn-IN), Tamil (ta-IN), Telugu (te-IN), Marathi (mr-IN), Gujarati (gu-IN), Kannada (kn-IN), Malayalam (ml-IN), Punjabi (pa-IN), Odia (or-IN)
- Sends transcript to Gemini for intent extraction and parameter parsing
- Formats response in simple, conversational language
- Uses text-to-speech to deliver response in same language as query
- Implements retry logic for failed recognition (max 3 attempts)
- Provides visual feedback during listening and processing

### 6. Gemini Analyzer

**Purpose**: Uses Google Gemini AI for natural language understanding and market analysis

**Interface**:
```typescript
interface GeminiAnalyzer {
  // Extract intent from voice query
  extractIntent(
    transcript: string,
    language: string
  ): Promise<QueryIntent>
  
  // Parse query parameters
  parseParameters(
    transcript: string,
    intent: QueryIntent
  ): Promise<QueryParameters>
  
  // Analyze market trends
  analyzeMarketTrends(
    marketData: MarketData[],
    context: AnalysisContext
  ): Promise<MarketInsights>
  
  // Generate natural language response
  generateResponse(
    data: any,
    intent: QueryIntent,
    language: string
  ): Promise<string>
}

interface AnalysisContext {
  product: Product
  region: string
  timeframe: string
  vendorProfile?: Vendor
}

interface MarketInsights {
  summary: string
  keyTrends: Trend[]
  opportunities: Opportunity[]
  risks: Risk[]
  recommendations: string[]
}

interface Trend {
  type: 'price' | 'demand' | 'competition'
  direction: 'up' | 'down' | 'stable'
  magnitude: 'minor' | 'moderate' | 'significant'
  description: string
}

interface Opportunity {
  type: 'pricing' | 'timing' | 'market_gap'
  description: string
  potentialImpact: 'low' | 'medium' | 'high'
  actionable: boolean
}

interface Risk {
  type: 'price_drop' | 'competition' | 'demand_decline'
  description: string
  severity: 'low' | 'medium' | 'high'
  mitigation: string
}
```

**Key Behaviors**:
- Uses Gemini 1.5 Flash for fast intent extraction (<2 seconds)
- Implements prompt engineering for accurate parameter extraction
- Handles multilingual input by translating to English for processing
- Generates context-aware responses tailored to vendor's situation
- Provides explanations in simple language suitable for low-literacy users
- Caches common queries to reduce API calls

### 7. Historical Tracker

**Purpose**: Stores and retrieves historical market data

**Interface**:
```typescript
interface HistoricalTracker {
  // Store market data point
  storeDataPoint(data: MarketData): Promise<void>
  
  // Retrieve historical data
  getHistoricalData(
    product: string,
    region: string,
    startDate: Date,
    endDate: Date
  ): Promise<MarketData[]>
  
  // Get data for specific periods
  getDataForPeriod(
    product: string,
    region: string,
    period: '7d' | '30d' | '90d' | '365d'
  ): Promise<MarketData[]>
  
  // Calculate statistics
  calculateStatistics(
    data: MarketData[]
  ): PriceStatistics
  
  // Identify significant events
  identifySignificantEvents(
    data: MarketData[]
  ): PriceEvent[]
}

interface PriceStatistics {
  mean: number
  median: number
  min: number
  max: number
  standardDeviation: number
  variance: number
}

interface PriceEvent {
  date: Date
  type: 'peak' | 'trough' | 'spike' | 'drop'
  price: number
  deviation: number
  description: string
}
```

**Key Behaviors**:
- Stores daily snapshots of market data
- Maintains minimum 365 days of history
- Implements data retention policy: daily data for 1 year, weekly aggregates for 3 years
- Calculates rolling statistics for trend analysis
- Identifies significant events using statistical thresholds (>2 standard deviations)
- Supports efficient range queries with indexed timestamps

### 8. Alert System

**Purpose**: Notifies vendors of important market changes and opportunities

**Interface**:
```typescript
interface AlertSystem {
  // Create alert
  createAlert(alert: Alert): Promise<string>
  
  // Send alert to vendor
  sendAlert(vendorId: string, alert: Alert): Promise<void>
  
  // Get vendor alert preferences
  getAlertPreferences(vendorId: string): Promise<AlertPreferences>
  
  // Update alert preferences
  updateAlertPreferences(
    vendorId: string,
    preferences: AlertPreferences
  ): Promise<void>
  
  // Check for alert conditions
  checkAlertConditions(
    product: Product,
    marketData: AggregatedMarketData
  ): Alert[]
}

interface Alert {
  id: string
  type: AlertType
  severity: 'info' | 'warning' | 'critical'
  title: string
  message: string
  data: any
  createdAt: Date
  expiresAt: Date
}

type AlertType = 
  | 'price_anomaly'
  | 'market_opportunity'
  | 'competition_change'
  | 'demand_spike'
  | 'seasonal_reminder'

interface AlertPreferences {
  enabled: boolean
  frequency: 'realtime' | 'hourly' | 'daily'
  priceThreshold: number  // percentage change to trigger alert
  deliveryMethods: ('push' | 'sms' | 'voice')[]
  quietHours: { start: string; end: string }
}
```

**Key Behaviors**:
- Checks for alert conditions every 15 minutes
- Detects price anomalies (>20% deviation from 7-day average)
- Identifies market opportunities (low competition + high demand)
- Tracks competition changes (>25% change in competitor count)
- Sends seasonal reminders 7 days before peak season
- Respects vendor quiet hours (default: 10 PM - 7 AM)
- Batches non-critical alerts to avoid notification fatigue
- Delivers critical alerts immediately via preferred method

### 9. Offline Cache

**Purpose**: Enables offline access to recent market data

**Interface**:
```typescript
interface OfflineCache {
  // Cache market data
  cacheData(key: string, data: any, ttl: number): Promise<void>
  
  // Retrieve cached data
  getCachedData(key: string): Promise<any | null>
  
  // Check if data is stale
  isStale(key: string): Promise<boolean>
  
  // Sync with server
  sync(): Promise<SyncResult>
  
  // Clear cache
  clear(): Promise<void>
}

interface SyncResult {
  success: boolean
  itemsSynced: number
  errors: string[]
}
```

**Key Behaviors**:
- Uses IndexedDB for client-side storage
- Caches most recent market data for vendor's products
- Stores data with 24-hour TTL
- Implements background sync when connectivity restored
- Shows clear offline indicators in UI
- Prioritizes critical data for caching (vendor's products, region data)

## Data Models

### Extended MarketData Interface

```typescript
interface MarketData {
  id: string
  product: string
  category: string
  region: string
  averagePrice: number
  priceRange: { min: number; max: number }
  trend: 'rising' | 'falling' | 'stable'
  competitionLevel: 'low' | 'medium' | 'high'
  demandLevel: 'very_low' | 'low' | 'medium' | 'high' | 'very_high'
  lastUpdated: Date
  source: DataSource[]
  confidence: 'high' | 'medium' | 'low'
  metadata: MarketDataMetadata
}

interface MarketDataMetadata {
  dataPoints: number
  oldestDataPoint: Date
  newestDataPoint: Date
  anomalyDetected: boolean
  seasonalAdjustment: number
}
```

### Product Interface (Extended)

```typescript
interface Product {
  id: string
  name: string
  category: string
  subcategory: string
  price: number
  unit: string
  quality: 'low' | 'medium' | 'high'
  quantity: number
  vendorId: string
  region: string
  priceFactors?: PriceFactor[]
  seasonality?: SeasonalPattern
}
```

### Vendor Interface

```typescript
interface Vendor {
  id: string
  name: string
  region: string
  categories: string[]
  language: string
  alertPreferences: AlertPreferences
  subscriptionTier: 'free' | 'basic' | 'premium'
}
```

### Transaction Interface

```typescript
interface Transaction {
  id: string
  productId: string
  vendorId: string
  customerId: string
  price: number
  quantity: number
  timestamp: Date
  region: string
  negotiated: boolean
}
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Market Data Retrieval Completeness

*For any* product and region query, the returned market data should include average price, price range (min and max), trend direction, competition level, demand level, last updated timestamp, data sources, and confidence level.

**Validates: Requirements 1.2, 3.1, 3.3**

### Property 2: Data Staleness Indication

*For any* market data with a timestamp older than 24 hours, the system should include a staleness indicator in the response.

**Validates: Requirements 1.3**

### Property 3: Multi-Source Data Aggregation

*For any* aggregated market data, the data should be sourced from at least three different sources (platform, APMC, eNAM) when all sources are available.

**Validates: Requirements 1.4**

### Property 4: Price Calculation Factor Influence

*For any* two fair price calculations where only one factor differs (quality, quantity, location, or market conditions), the calculated prices should be different, demonstrating that all factors influence the result.

**Validates: Requirements 1.5, 2.2, 8.1**

### Property 5: Demand Forecast Period Completeness

*For any* demand forecast request, the response should include predictions for exactly three periods: 7 days, 14 days, and 30 days ahead.

**Validates: Requirements 2.1**

### Property 6: Demand Classification Thresholds

*For any* demand forecast, if the predicted change is greater than +30%, it should be classified as "high opportunity", and if less than -30%, it should be classified as "low opportunity".

**Validates: Requirements 2.3, 2.4**

### Property 7: Forecast Confidence Inclusion

*For any* demand forecast, each prediction period should include a confidence level (high, medium, or low).

**Validates: Requirements 2.5**

### Property 8: Competition Level Classification

*For any* competition analysis, the competition level should be classified as "low" for 0-5 vendors, "medium" for 6-15 vendors, and "high" for 16 or more vendors.

**Validates: Requirements 3.2**

### Property 9: Vendor Price Position Calculation

*For any* vendor price and market average price, the system should correctly classify the position as "below_market" (< -10% from average), "at_market" (-10% to +10%), or "above_market" (> +10%).

**Validates: Requirements 3.4**

### Property 10: Competition Change Alerts

*For any* competition level change exceeding 25%, the alert system should generate a notification for affected vendors.

**Validates: Requirements 3.5**

### Property 11: Voice Query Transcription

*For any* valid voice query in a supported language, the system should produce a text transcript within the timeout period.

**Validates: Requirements 4.2**

### Property 12: Query Parameter Extraction

*For any* transcribed market query containing product, region, and timeframe information, the Gemini analyzer should extract all three parameters correctly.

**Validates: Requirements 4.3**

### Property 13: Voice Response Language Consistency

*For any* voice query in language X, the voice response should be in the same language X.

**Validates: Requirements 4.4**

### Property 14: Historical Data Retention

*For any* product and region, querying historical data for a date within the past 365 days should return data (assuming the product existed at that time).

**Validates: Requirements 5.1**

### Property 15: Historical Period Availability

*For any* historical data request, the response should include data for all four standard periods: 7-day, 30-day, 90-day, and 365-day.

**Validates: Requirements 5.2**

### Property 16: Significant Event Detection

*For any* historical price data series, prices that deviate more than 2 standard deviations from the mean should be identified as significant events (peaks, drops, or anomalies).

**Validates: Requirements 5.4**

### Property 17: Year-over-Year Comparison

*For any* seasonal product with at least 2 years of historical data, the system should calculate and display year-over-year price comparisons.

**Validates: Requirements 5.5**

### Property 18: Price Anomaly Detection Threshold

*For any* current price that deviates more than 20% from the 7-day moving average, the system should detect and flag it as a price anomaly.

**Validates: Requirements 6.1**

### Property 19: Anomaly Notification Generation

*For any* detected price anomaly, the alert system should generate a notification for vendors selling that product in the affected region.

**Validates: Requirements 6.2**

### Property 20: Anomaly Classification

*For any* price anomaly, the system should classify it as an "opportunity" if favorable to the vendor's position, or a "threat" if unfavorable.

**Validates: Requirements 6.3**

### Property 21: Market Opportunity Detection

*For any* product-region combination where competition level is "low" AND demand level is "high" or "very_high", the alert system should generate a market opportunity notification.

**Validates: Requirements 6.4**

### Property 22: Alert Preference Persistence

*For any* vendor's saved alert preferences, subsequent alert generation should respect those preferences (frequency, threshold, delivery method).

**Validates: Requirements 6.5**

### Property 23: API Fallback Behavior

*For any* government API request that fails or times out, the system should fall back to cached data and set the confidence level to indicate reduced freshness.

**Validates: Requirements 7.3**

### Property 24: Data Normalization Consistency

*For any* raw data from APMC, eNAM, or platform sources, the normalized output should conform to the standard MarketData interface structure.

**Validates: Requirements 7.4**

### Property 25: Exponential Backoff Implementation

*For any* API rate limit error, subsequent retry attempts should use exponentially increasing delays (1s, 2s, 4s, 8s, 16s).

**Validates: Requirements 7.5**

### Property 26: Fair Price Recommendation Structure

*For any* fair price calculation, the result should include exactly three price points: competitive, recommended, and premium, each with price, margin, and rationale.

**Validates: Requirements 8.2, 8.3**

### Property 27: Quality-Based Price Adjustment

*For any* product with above-average quality, the recommended price should be 5-15% higher than the base market price.

**Validates: Requirements 8.4**

### Property 28: Competition-Based Price Adjustment

*For any* product in a low-competition market, the recommended price should be 10-20% higher than the base market price.

**Validates: Requirements 8.5**

### Property 29: Festival Impact on Demand

*For any* product when a relevant festival is within 14 days, the demand forecast should be adjusted based on historical festival patterns.

**Validates: Requirements 9.2**

### Property 30: Seasonal Product Identification

*For any* product classified as seasonal, the system should display typical peak season dates.

**Validates: Requirements 9.3**

### Property 31: Peak Season Alert Timing

*For any* seasonal product approaching peak season, the alert system should generate a notification exactly 7 days before the peak season starts.

**Validates: Requirements 9.4**

### Property 32: Monsoon Season Adjustment

*For any* agricultural product during monsoon season (June-September), the demand forecast should differ from non-monsoon forecasts for the same product.

**Validates: Requirements 9.5**

### Property 33: Offline Data Caching

*For any* market data query while online, the most recent data should be stored in the offline cache for later access.

**Validates: Requirements 10.1**

### Property 34: Offline Mode Data Display

*For any* market data request while offline, the system should return cached data with an offline indicator and last update timestamp.

**Validates: Requirements 10.2, 10.5**

### Property 35: Connectivity Restoration Sync

*For any* transition from offline to online state, the system should automatically initiate a data sync operation.

**Validates: Requirements 10.3**

### Property 36: Category-Specific Factor Application

*For any* two products in different categories, the price factors applied should differ according to category-specific rules (e.g., freshness for vegetables vs. craftsmanship for handicrafts).

**Validates: Requirements 11.1, 11.2, 11.3, 11.4**

### Property 37: Price Factor Weighting

*For any* price calculation, factors with higher weights should have proportionally greater impact on the final price than factors with lower weights.

**Validates: Requirements 11.5**

### Property 38: Product Listing Integration

*For any* product listing creation or edit operation, the system should fetch and display relevant market data for that product and region.

**Validates: Requirements 12.1**

### Property 39: Negotiation Price Guidance

*For any* active negotiation session, the system should provide real-time fair price guidance based on current market conditions.

**Validates: Requirements 12.2**

### Property 40: Interface Compatibility

*For any* existing Product or MarketData interface usage, the Market Analytics system should work without requiring interface modifications.

**Validates: Requirements 12.3**

### Property 41: Dashboard Metrics Completeness

*For any* vendor dashboard view, the displayed metrics should include price position, demand trend, and competition level for the vendor's products.

**Validates: Requirements 12.4**



## Error Handling

### API Failures

**Government API Errors (APMC, eNAM)**:
- Implement exponential backoff for transient failures (1s, 2s, 4s, 8s, 16s max)
- Fall back to cached data after 5 failed retry attempts
- Set confidence level to "low" when using cached data
- Display clear indicators to users about data staleness
- Log all API failures for monitoring and debugging

**Gemini API Errors**:
- Implement retry logic with 3 attempts for transient failures
- Fall back to rule-based intent extraction if Gemini unavailable
- Cache common query patterns to reduce API dependency
- Provide graceful degradation: show data without AI insights if needed
- Display user-friendly error messages in vendor's language

### Voice Interface Errors

**Speech Recognition Failures**:
- Allow up to 3 retry attempts with helpful prompts
- Provide visual feedback during listening state
- Offer text input as fallback option
- Log recognition failures to improve language models
- Handle ambient noise by adjusting recognition sensitivity

**Speech Synthesis Failures**:
- Fall back to text display if voice output fails
- Cache synthesized audio for common responses
- Provide manual replay option for users
- Support multiple voice engines as fallback

### Data Quality Issues

**Missing or Incomplete Data**:
- Clearly indicate which data sources are unavailable
- Calculate confidence levels based on available data
- Provide partial results rather than complete failure
- Suggest alternative products or regions with better data
- Allow users to proceed with warnings about data quality

**Data Inconsistencies**:
- Flag anomalies that may indicate data quality issues
- Cross-validate data across multiple sources
- Apply statistical outlier detection
- Provide data source attribution for transparency
- Allow users to report suspected data issues

### Network Connectivity

**Offline Mode**:
- Detect connectivity loss immediately
- Switch to cached data automatically
- Display prominent offline indicator
- Queue user actions for sync when online
- Provide clear messaging about limited functionality

**Intermittent Connectivity**:
- Implement request queuing and retry logic
- Use optimistic UI updates with rollback on failure
- Prioritize critical data requests
- Batch non-urgent requests to reduce overhead
- Show loading states with timeout handling

### User Input Errors

**Invalid Queries**:
- Validate product names against known catalog
- Suggest corrections for misspelled products
- Provide examples of valid query formats
- Handle ambiguous queries by asking for clarification
- Support fuzzy matching for product names

**Unsupported Languages**:
- Detect unsupported language attempts
- Provide list of supported languages
- Offer to switch to nearest supported language
- Fall back to English as universal fallback
- Log unsupported language requests for future expansion

### System Errors

**Database Errors**:
- Implement connection pooling and retry logic
- Use read replicas for high availability
- Cache frequently accessed data
- Provide degraded service using cache during outages
- Alert administrators for persistent failures

**Calculation Errors**:
- Validate all inputs before calculations
- Handle edge cases (zero prices, missing factors)
- Provide default values for missing parameters
- Log calculation errors with full context
- Display user-friendly error messages

## Testing Strategy

### Dual Testing Approach

The Market Analytics system requires both **unit testing** and **property-based testing** for comprehensive coverage:

**Unit Tests** focus on:
- Specific examples demonstrating correct behavior
- Edge cases (empty data, boundary values, extreme inputs)
- Error conditions and failure modes
- Integration points between components
- UI component rendering and interactions

**Property Tests** focus on:
- Universal properties that hold for all inputs
- Comprehensive input coverage through randomization
- Invariants that must be maintained
- Relationship properties between inputs and outputs
- Round-trip properties for data transformations

Both approaches are complementary and necessary. Unit tests catch concrete bugs and validate specific scenarios, while property tests verify general correctness across the input space.

### Property-Based Testing Configuration

**Library Selection**:
- **TypeScript/JavaScript**: Use `fast-check` library for property-based testing
- Integrate with existing Jest test framework
- Configure minimum 100 iterations per property test

**Test Organization**:
- Group property tests by component (PIE, DF, CA, etc.)
- Each correctness property from design maps to one property test
- Tag each test with feature name and property number
- Example tag: `// Feature: market-analytics, Property 1: Market Data Retrieval Completeness`

**Generator Strategy**:
- Create custom generators for domain objects (Product, MarketData, Vendor)
- Generate realistic test data (valid price ranges, actual Indian regions)
- Include edge cases in generators (zero prices, empty strings, boundary dates)
- Use shrinking to find minimal failing examples

**Property Test Examples**:

```typescript
// Property 6: Demand Classification Thresholds
// Feature: market-analytics, Property 6
describe('Demand Forecaster', () => {
  it('should classify demand changes above +30% as high opportunity', () => {
    fc.assert(
      fc.property(
        fc.record({
          currentDemand: fc.integer({ min: 100, max: 10000 }),
          changePercent: fc.float({ min: 30.01, max: 200 })
        }),
        ({ currentDemand, changePercent }) => {
          const forecast = demandForecaster.forecast({
            currentDemand,
            changePercent
          });
          expect(forecast.classification).toBe('high_opportunity');
        }
      ),
      { numRuns: 100 }
    );
  });
});

// Property 18: Price Anomaly Detection Threshold
// Feature: market-analytics, Property 18
describe('Alert System', () => {
  it('should detect anomalies when price deviates >20% from 7-day average', () => {
    fc.assert(
      fc.property(
        fc.record({
          average: fc.float({ min: 10, max: 1000 }),
          deviation: fc.float({ min: 0.21, max: 2.0 })
        }),
        ({ average, deviation }) => {
          const currentPrice = average * (1 + deviation);
          const anomaly = alertSystem.detectAnomaly(currentPrice, average);
          expect(anomaly).not.toBeNull();
          expect(anomaly.deviationPercentage).toBeGreaterThan(20);
        }
      ),
      { numRuns: 100 }
    );
  });
});
```

### Unit Testing Strategy

**Component Testing**:
- Test each component in isolation with mocked dependencies
- Verify correct API calls and data transformations
- Test error handling and edge cases
- Validate UI component rendering

**Integration Testing**:
- Test data flow between components
- Verify API integration with APMC and eNAM
- Test voice interface with Web Speech API
- Validate offline/online transitions

**Example Unit Tests**:

```typescript
describe('Market Data Aggregator', () => {
  it('should normalize APMC data to MarketData format', () => {
    const rawAPMC: RawAPMCData = {
      commodity: 'Tomato',
      market: 'Delhi',
      arrival: 1000,
      minPrice: 15,
      maxPrice: 25,
      modalPrice: 20,
      date: '2024-01-15'
    };
    
    const normalized = aggregator.normalizeData(rawAPMC, 'apmc');
    
    expect(normalized.product).toBe('Tomato');
    expect(normalized.region).toBe('Delhi');
    expect(normalized.averagePrice).toBe(20);
    expect(normalized.priceRange).toEqual({ min: 15, max: 25 });
  });
  
  it('should handle missing APMC data gracefully', () => {
    const result = aggregator.fetchAPMCData('InvalidProduct', 'InvalidRegion');
    
    expect(result).rejects.toThrow();
  });
});

describe('Voice Interface', () => {
  it('should handle recognition failure with retry prompt', async () => {
    mockSpeechRecognition.onerror({ error: 'no-speech' });
    
    expect(voiceInterface.getRetryCount()).toBe(1);
    expect(voiceInterface.getPromptMessage()).toContain('repeat');
  });
});
```

### Test Coverage Goals

**Code Coverage**:
- Minimum 80% line coverage for all components
- 90% coverage for critical paths (price calculation, anomaly detection)
- 100% coverage for error handling code

**Property Coverage**:
- All 41 correctness properties must have corresponding property tests
- Each property test runs minimum 100 iterations
- Property tests must cover edge cases through generators

**Integration Coverage**:
- All external API integrations tested with mocks
- All component interactions tested
- All user workflows tested end-to-end

### Testing Tools and Infrastructure

**Test Framework**: Jest with TypeScript support
**Property Testing**: fast-check library
**Mocking**: Jest mocks for external APIs and browser APIs
**Coverage**: Istanbul/nyc for coverage reporting
**CI/CD**: Run all tests on every commit, block merge if tests fail
**Performance**: Monitor test execution time, optimize slow tests

### Continuous Testing

**Pre-commit**: Run unit tests and linting
**CI Pipeline**: Run full test suite including property tests
**Nightly**: Run extended property tests with 1000+ iterations
**Monitoring**: Track test failures and flakiness in production
