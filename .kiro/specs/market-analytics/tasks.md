# Implementation Plan: Market Analytics

## Overview

This implementation plan breaks down the Market Analytics feature into discrete, incremental coding tasks. Each task builds on previous work, with property-based tests integrated throughout to validate correctness early. The implementation follows a layered approach: data layer first, then analysis components, and finally interface integration.

## Tasks

- [ ] 1. Set up Market Analytics infrastructure and data models
  - Create directory structure: `app/services/market-analytics/`
  - Define TypeScript interfaces for all data models (MarketData, AggregatedMarketData, PriceIntelligence, etc.)
  - Set up IndexedDB schema for offline cache
  - Configure fast-check library for property-based testing
  - _Requirements: 10.1, 12.3_

- [ ] 2. Implement Market Data Aggregator
  - [ ] 2.1 Create data fetching and normalization logic
    - Implement `fetchAPMCData()` with API integration
    - Implement `fetchENAMData()` with API integration
    - Implement `fetchPlatformData()` from existing transactions
    - Create `normalizeData()` to convert raw data to MarketData format
    - Implement exponential backoff retry logic
    - _Requirements: 7.1, 7.2, 7.4, 7.5_
  
  - [ ]* 2.2 Write property test for data normalization
    - **Property 24: Data Normalization Consistency**
    - **Validates: Requirements 7.4**
  
  - [ ]* 2.3 Write property test for exponential backoff
    - **Property 25: Exponential Backoff Implementation**
    - **Validates: Requirements 7.5**
  
  - [ ] 2.4 Implement data aggregation and confidence calculation
    - Create `aggregateData()` to combine multiple sources
    - Calculate confidence levels based on data freshness and source count
    - Implement fallback to cached data on API failure
    - _Requirements: 1.4, 7.3_
  
  - [ ]* 2.5 Write property test for multi-source aggregation
    - **Property 3: Multi-Source Data Aggregation**
    - **Validates: Requirements 1.4**
  
  - [ ]* 2.6 Write property test for API fallback behavior
    - **Property 23: API Fallback Behavior**
    - **Validates: Requirements 7.3**

- [ ] 3. Implement Historical Tracker
  - [ ] 3.1 Create data storage and retrieval system
    - Implement `storeDataPoint()` for daily snapshots
    - Implement `getHistoricalData()` with date range queries
    - Implement `getDataForPeriod()` for standard periods (7d, 30d, 90d, 365d)
    - Set up data retention policy (daily for 1 year, weekly for 3 years)
    - _Requirements: 5.1, 5.2_
  
  - [ ]* 3.2 Write property test for data retention
    - **Property 14: Historical Data Retention**
    - **Validates: Requirements 5.1**
  
  - [ ]* 3.3 Write property test for period availability
    - **Property 15: Historical Period Availability**
    - **Validates: Requirements 5.2**
  
  - [ ] 3.4 Implement statistical analysis and event detection
    - Create `calculateStatistics()` for mean, median, std dev
    - Implement `identifySignificantEvents()` using 2-sigma threshold
    - Calculate year-over-year comparisons for seasonal products
    - _Requirements: 5.4, 5.5_
  
  - [ ]* 3.5 Write property test for significant event detection
    - **Property 16: Significant Event Detection**
    - **Validates: Requirements 5.4**
  
  - [ ]* 3.6 Write property test for YoY comparison
    - **Property 17: Year-over-Year Comparison**
    - **Validates: Requirements 5.5**

- [ ] 4. Checkpoint - Ensure data layer tests pass
  - Run all property tests for Market Data Aggregator and Historical Tracker
  - Verify data flows correctly from APIs to storage
  - Ensure all tests pass, ask the user if questions arise

- [ ] 5. Implement Price Intelligence Engine
  - [ ] 5.1 Create price retrieval and analysis
    - Implement `getCurrentPrice()` to fetch and aggregate market data
    - Calculate 7-day moving average for baseline
    - Implement data staleness detection (>24 hours)
    - _Requirements: 1.1, 1.2, 1.3_
  
  - [ ]* 5.2 Write property test for data completeness
    - **Property 1: Market Data Retrieval Completeness**
    - **Validates: Requirements 1.2, 3.1, 3.3**
  
  - [ ]* 5.3 Write property test for staleness indication
    - **Property 2: Data Staleness Indication**
    - **Validates: Requirements 1.3**
  
  - [ ] 5.4 Implement fair price calculation
    - Create `calculateFairPrice()` with three price points (competitive, recommended, premium)
    - Apply quality multiplier (±5-15%)
    - Apply competition multiplier (±10-20%)
    - Apply seasonal multiplier
    - Calculate profit margins for each price point
    - _Requirements: 1.5, 8.1, 8.2, 8.3, 8.4, 8.5_
  
  - [ ]* 5.5 Write property test for price calculation factors
    - **Property 4: Price Calculation Factor Influence**
    - **Validates: Requirements 1.5, 2.2, 8.1**
  
  - [ ]* 5.6 Write property test for fair price structure
    - **Property 26: Fair Price Recommendation Structure**
    - **Validates: Requirements 8.2, 8.3**
  
  - [ ]* 5.7 Write property test for quality-based adjustment
    - **Property 27: Quality-Based Price Adjustment**
    - **Validates: Requirements 8.4**
  
  - [ ]* 5.8 Write property test for competition-based adjustment
    - **Property 28: Competition-Based Price Adjustment**
    - **Validates: Requirements 8.5**
  
  - [ ] 5.9 Implement category-specific price factors
    - Create `applyCategoryFactors()` with category-specific logic
    - Define factors for Agriculture (freshness, season, demand, transport)
    - Define factors for Handicrafts (craftsmanship, materials, uniqueness)
    - Define factors for Services (skill, experience, location, time)
    - Implement factor weighting system
    - _Requirements: 11.1, 11.2, 11.3, 11.4, 11.5_
  
  - [ ]* 5.10 Write property test for category-specific factors
    - **Property 36: Category-Specific Factor Application**
    - **Validates: Requirements 11.1, 11.2, 11.3, 11.4**
  
  - [ ]* 5.11 Write property test for factor weighting
    - **Property 37: Price Factor Weighting**
    - **Validates: Requirements 11.5**
  
  - [ ] 5.12 Implement price anomaly detection
    - Create `detectAnomalies()` with 20% deviation threshold
    - Calculate deviation from 7-day average
    - Classify anomaly severity (minor, moderate, severe)
    - _Requirements: 6.1_
  
  - [ ]* 5.13 Write property test for anomaly detection
    - **Property 18: Price Anomaly Detection Threshold**
    - **Validates: Requirements 6.1**

- [ ] 6. Implement Demand Forecaster
  - [ ] 6.1 Create demand prediction system
    - Implement `forecastDemand()` for 7, 14, and 30-day predictions
    - Use 90-day historical data for baseline
    - Apply moving average smoothing
    - Calculate confidence levels based on data points and variance
    - _Requirements: 2.1, 2.5_
  
  - [ ]* 6.2 Write property test for forecast period completeness
    - **Property 5: Demand Forecast Period Completeness**
    - **Validates: Requirements 2.1**
  
  - [ ]* 6.3 Write property test for confidence inclusion
    - **Property 7: Forecast Confidence Inclusion**
    - **Validates: Requirements 2.5**
  
  - [ ] 6.4 Implement seasonality and festival analysis
    - Create `analyzeSeasonality()` using year-over-year comparison
    - Implement festival calendar with major Indian festivals
    - Create `getFestivalImpact()` for festival-based adjustments
    - Apply monsoon season adjustments for agricultural products
    - _Requirements: 2.2, 9.1, 9.2, 9.3, 9.5_
  
  - [ ]* 6.5 Write property test for festival impact
    - **Property 29: Festival Impact on Demand**
    - **Validates: Requirements 9.2**
  
  - [ ]* 6.6 Write property test for monsoon adjustment
    - **Property 32: Monsoon Season Adjustment**
    - **Validates: Requirements 9.5**
  
  - [ ]* 6.7 Write property test for seasonal product identification
    - **Property 30: Seasonal Product Identification**
    - **Validates: Requirements 9.3**
  
  - [ ] 6.8 Implement demand classification
    - Classify demand changes: very_high (>50%), high (30-50%), medium (-30 to +30%), low (-50 to -30%), very_low (<-50%)
    - _Requirements: 2.3, 2.4_
  
  - [ ]* 6.9 Write property test for demand classification
    - **Property 6: Demand Classification Thresholds**
    - **Validates: Requirements 2.3, 2.4**

- [ ] 7. Implement Competition Analyzer
  - [ ] 7.1 Create competition analysis system
    - Implement `analyzeCompetition()` to query platform vendors
    - Count competing vendors in region
    - Calculate competition level: low (0-5), medium (6-15), high (16+)
    - _Requirements: 3.1, 3.2_
  
  - [ ]* 7.2 Write property test for competition level classification
    - **Property 8: Competition Level Classification**
    - **Validates: Requirements 3.2**
  
  - [ ] 7.3 Implement competitor pricing analysis
    - Create `getCompetitorPricing()` to aggregate competitor prices
    - Calculate price distribution (below, average, above)
    - Implement `calculateMarketPosition()` for vendor positioning
    - _Requirements: 3.3, 3.4_
  
  - [ ]* 7.4 Write property test for vendor price position
    - **Property 9: Vendor Price Position Calculation**
    - **Validates: Requirements 3.4**

- [ ] 8. Checkpoint - Ensure analysis layer tests pass
  - Run all property tests for PIE, Demand Forecaster, and Competition Analyzer
  - Verify calculations produce correct results
  - Ensure all tests pass, ask the user if questions arise

- [ ] 9. Implement Alert System
  - [ ] 9.1 Create alert detection and generation
    - Implement `checkAlertConditions()` for price anomalies
    - Detect market opportunities (low competition + high demand)
    - Detect competition changes (>25%)
    - Detect seasonal reminders (7 days before peak)
    - _Requirements: 3.5, 6.1, 6.4, 9.4_
  
  - [ ]* 9.2 Write property test for competition change alerts
    - **Property 10: Competition Change Alerts**
    - **Validates: Requirements 3.5**
  
  - [ ]* 9.3 Write property test for market opportunity detection
    - **Property 21: Market Opportunity Detection**
    - **Validates: Requirements 6.4**
  
  - [ ]* 9.4 Write property test for peak season alert timing
    - **Property 31: Peak Season Alert Timing**
    - **Validates: Requirements 9.4**
  
  - [ ] 9.5 Implement alert notification system
    - Create `sendAlert()` with notification delivery
    - Implement alert preferences management
    - Respect quiet hours (10 PM - 7 AM default)
    - Batch non-critical alerts
    - _Requirements: 6.2, 6.3, 6.5_
  
  - [ ]* 9.6 Write property test for anomaly notification
    - **Property 19: Anomaly Notification Generation**
    - **Validates: Requirements 6.2**
  
  - [ ]* 9.7 Write property test for anomaly classification
    - **Property 20: Anomaly Classification**
    - **Validates: Requirements 6.3**
  
  - [ ]* 9.8 Write property test for alert preference persistence
    - **Property 22: Alert Preference Persistence**
    - **Validates: Requirements 6.5**

- [ ] 10. Implement Gemini Analyzer for voice queries
  - [ ] 10.1 Create intent extraction and parameter parsing
    - Implement `extractIntent()` using Gemini API
    - Create `parseParameters()` to extract product, region, timeframe
    - Implement retry logic (3 attempts)
    - Cache common query patterns
    - _Requirements: 4.3_
  
  - [ ]* 10.2 Write property test for parameter extraction
    - **Property 12: Query Parameter Extraction**
    - **Validates: Requirements 4.3**
  
  - [ ] 10.3 Create market insights generation
    - Implement `analyzeMarketTrends()` for AI-powered insights
    - Generate natural language summaries
    - Identify opportunities and risks
    - Create actionable recommendations
    - _Requirements: 2.2_
  
  - [ ] 10.4 Implement multilingual response generation
    - Create `generateResponse()` with language-specific formatting
    - Translate responses to vendor's language
    - Use simple, conversational language for low-literacy users
    - _Requirements: 4.4_

- [ ] 11. Implement Voice Interface
  - [ ] 11.1 Create voice input handling
    - Implement `startListening()` with Web Speech API
    - Configure speech recognition for 10 Indian languages
    - Implement retry logic (max 3 attempts)
    - Provide visual feedback during listening
    - _Requirements: 4.1, 4.2, 4.5_
  
  - [ ]* 11.2 Write property test for voice transcription
    - **Property 11: Voice Query Transcription**
    - **Validates: Requirements 4.2**
  
  - [ ] 11.3 Create voice output handling
    - Implement `speak()` with Web Speech API synthesis
    - Support 10 Indian languages for output
    - Implement fallback to text display on failure
    - Cache synthesized audio for common responses
    - _Requirements: 4.4_
  
  - [ ]* 11.4 Write property test for language consistency
    - **Property 13: Voice Response Language Consistency**
    - **Validates: Requirements 4.4**
  
  - [ ] 11.5 Integrate voice with Gemini analyzer
    - Connect voice transcription to intent extraction
    - Process queries through analysis pipeline
    - Format responses for voice output
    - Handle errors gracefully with helpful prompts
    - _Requirements: 4.3, 4.5_

- [ ] 12. Implement Offline Cache
  - [ ] 12.1 Create IndexedDB cache management
    - Implement `cacheData()` with TTL support
    - Implement `getCachedData()` with staleness checking
    - Implement `sync()` for background synchronization
    - Prioritize vendor's products and region data
    - _Requirements: 10.1, 10.2, 10.5_
  
  - [ ]* 12.2 Write property test for offline data caching
    - **Property 33: Offline Data Caching**
    - **Validates: Requirements 10.1**
  
  - [ ]* 12.3 Write property test for offline mode display
    - **Property 34: Offline Mode Data Display**
    - **Validates: Requirements 10.2, 10.5**
  
  - [ ] 12.4 Implement connectivity detection and sync
    - Detect online/offline transitions
    - Trigger automatic sync on reconnection
    - Queue user actions during offline mode
    - _Requirements: 10.3_
  
  - [ ]* 12.5 Write property test for connectivity restoration sync
    - **Property 35: Connectivity Restoration Sync**
    - **Validates: Requirements 10.3**

- [ ] 13. Checkpoint - Ensure interface layer tests pass
  - Run all property tests for Alert System, Gemini Analyzer, Voice Interface, and Offline Cache
  - Verify voice interactions work correctly
  - Ensure all tests pass, ask the user if questions arise

- [ ] 14. Create React components for Market Analytics UI
  - [ ] 14.1 Create MarketAnalyticsDashboard component
    - Display key metrics: price position, demand trend, competition level
    - Show real-time price intelligence
    - Integrate with existing vendor dashboard
    - _Requirements: 12.4_
  
  - [ ]* 14.2 Write property test for dashboard metrics completeness
    - **Property 41: Dashboard Metrics Completeness**
    - **Validates: Requirements 12.4**
  
  - [ ] 14.3 Create PriceIntelligenceCard component
    - Display current price, average, range, trend
    - Show fair price recommendations (competitive, recommended, premium)
    - Visualize price position relative to market
    - _Requirements: 1.2, 8.2_
  
  - [ ] 14.4 Create DemandForecastChart component
    - Visualize demand predictions for 7, 14, 30 days
    - Show confidence levels
    - Highlight opportunities and risks
    - _Requirements: 2.1, 2.5_
  
  - [ ] 14.5 Create CompetitionAnalysisCard component
    - Display competitor count and competition level
    - Show vendor's price position
    - Visualize price distribution
    - _Requirements: 3.1, 3.2, 3.3, 3.4_
  
  - [ ] 14.6 Create HistoricalTrendChart component
    - Visualize price trends with line charts
    - Highlight significant events (peaks, drops, anomalies)
    - Support multiple time periods (7d, 30d, 90d, 365d)
    - Show year-over-year comparisons
    - _Requirements: 5.2, 5.3, 5.4, 5.5_
  
  - [ ] 14.7 Create VoiceQueryInterface component
    - Implement voice input button with visual feedback
    - Display transcription in real-time
    - Show AI response with voice playback
    - Support language selection
    - Handle errors with retry prompts
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5_
  
  - [ ] 14.8 Create AlertNotificationPanel component
    - Display active alerts with severity indicators
    - Show alert preferences configuration
    - Support alert dismissal and actions
    - _Requirements: 6.2, 6.3, 6.5_
  
  - [ ] 14.9 Create OfflineIndicator component
    - Show offline status prominently
    - Display last update timestamp for cached data
    - Show sync progress when reconnecting
    - _Requirements: 10.2, 10.5_

- [ ] 15. Integrate Market Analytics with existing platform features
  - [ ] 15.1 Integrate with product listing flow
    - Display market data inline during product creation/editing
    - Show fair price recommendations
    - Auto-populate suggested prices
    - _Requirements: 12.1_
  
  - [ ]* 15.2 Write property test for product listing integration
    - **Property 38: Product Listing Integration**
    - **Validates: Requirements 12.1**
  
  - [ ] 15.3 Integrate with negotiation flow
    - Provide real-time fair price guidance during negotiations
    - Show market context to vendors
    - Display competition and demand insights
    - _Requirements: 12.2_
  
  - [ ]* 15.4 Write property test for negotiation price guidance
    - **Property 39: Negotiation Price Guidance**
    - **Validates: Requirements 12.2**
  
  - [ ] 15.5 Ensure interface compatibility
    - Verify Market Analytics works with existing Product interface
    - Verify compatibility with existing MarketData interface
    - Test authentication and user context sharing
    - _Requirements: 12.3, 12.5_
  
  - [ ]* 15.6 Write property test for interface compatibility
    - **Property 40: Interface Compatibility**
    - **Validates: Requirements 12.3**

- [ ] 16. Implement PWA features for offline capability
  - [ ] 16.1 Create service worker for offline support
    - Cache static assets (HTML, CSS, JS)
    - Cache API responses with stale-while-revalidate strategy
    - Implement background sync for queued actions
    - _Requirements: 10.4_
  
  - [ ] 16.2 Update manifest.json for PWA compliance
    - Add Market Analytics icons and metadata
    - Configure display mode and theme colors
    - Set up shortcuts for quick access
    - _Requirements: 10.4_

- [ ] 17. Create API routes for Market Analytics
  - [ ] 17.1 Create `/api/market-analytics/price` endpoint
    - Handle price intelligence queries
    - Return current market data with confidence levels
    - Implement caching and rate limiting
    - _Requirements: 1.1, 1.2_
  
  - [ ] 17.2 Create `/api/market-analytics/forecast` endpoint
    - Handle demand forecast requests
    - Return predictions for 7, 14, 30 days
    - Include confidence levels and factors
    - _Requirements: 2.1_
  
  - [ ] 17.3 Create `/api/market-analytics/competition` endpoint
    - Handle competition analysis requests
    - Return competitor data and vendor position
    - _Requirements: 3.1, 3.2, 3.3, 3.4_
  
  - [ ] 17.4 Create `/api/market-analytics/historical` endpoint
    - Handle historical data queries
    - Support multiple time periods
    - Return statistics and significant events
    - _Requirements: 5.1, 5.2, 5.4, 5.5_
  
  - [ ] 17.5 Create `/api/market-analytics/voice` endpoint
    - Handle voice query processing
    - Integrate with Gemini for intent extraction
    - Return formatted responses for voice output
    - _Requirements: 4.2, 4.3, 4.4_
  
  - [ ] 17.6 Create `/api/market-analytics/alerts` endpoint
    - Handle alert subscription and preferences
    - Return active alerts for vendor
    - Support alert dismissal
    - _Requirements: 6.2, 6.5_

- [ ] 18. Final checkpoint - Comprehensive testing
  - Run full test suite including all property tests (minimum 100 iterations each)
  - Test voice interface in multiple languages
  - Test offline/online transitions
  - Verify integration with existing platform features
  - Test with realistic vendor data
  - Ensure all tests pass, ask the user if questions arise

- [ ] 19. Performance optimization and monitoring
  - [ ] 19.1 Optimize API response times
    - Implement request caching
    - Add database indexes for common queries
    - Optimize Gemini API calls
    - _Requirements: 1.1, 4.2_
  
  - [ ] 19.2 Optimize client-side performance
    - Implement lazy loading for charts
    - Optimize IndexedDB queries
    - Reduce bundle size with code splitting
    - _Requirements: 10.1_
  
  - [ ] 19.3 Add monitoring and logging
    - Log API failures and retry attempts
    - Track voice recognition success rates
    - Monitor alert generation and delivery
    - Track offline/online transitions

## Notes

- Tasks marked with `*` are optional property-based tests that can be skipped for faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation at key milestones
- Property tests validate universal correctness properties with minimum 100 iterations
- Integration tasks ensure seamless connection with existing SmartEco platform
- Voice interface supports 10 Indian languages: Hindi, Bengali, Tamil, Telugu, Marathi, Gujarati, Kannada, Malayalam, Punjabi, Odia
- All components must work offline with cached data
- Fair price recommendations must consider category-specific factors
