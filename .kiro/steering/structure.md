# Project Structure

## Directory Organization

```
app/                          # Next.js 14 App Router
├── components/               # React components
│   ├── CategorySelector.tsx
│   ├── LanguageSelector.tsx
│   ├── VendorMarketplace.tsx
│   ├── VoiceButton.tsx
│   ├── VoiceNegotiation.tsx
│   └── VoiceRegistration.tsx
├── data/                     # Static data and translations
│   ├── categories.ts         # Trade categories and subcategories
│   └── languages.ts          # Language definitions and translations
├── services/                 # External service integrations
│   └── geminiService.ts      # Google Gemini AI service
├── types/                    # TypeScript type definitions
│   └── index.ts              # Shared types (User, Product, Deal, etc.)
├── utils/                    # Utility functions
│   └── voiceEngine.ts        # Voice recognition/synthesis utilities
├── globals.css               # Global styles and Tailwind directives
├── layout.tsx                # Root layout with metadata
└── page.tsx                  # Main application entry point

public/                       # Static assets
└── manifest.json             # PWA manifest

.kiro/                        # Kiro configuration
├── specs/                    # Feature specifications
└── steering/                 # AI assistant guidance documents
```

## Component Architecture

### State Management
- React `useState` for local component state
- Props drilling for shared state (no global state library)
- App state managed in `page.tsx` with state machine pattern

### Component Patterns
- Client components marked with `'use client'` directive
- Functional components with TypeScript interfaces for props
- Event handlers passed as props (e.g., `onLanguageSelect`, `onRegistrationComplete`)

### Naming Conventions
- Components: PascalCase (e.g., `VoiceButton.tsx`)
- Files: camelCase for utilities/services (e.g., `geminiService.ts`)
- Types: PascalCase interfaces (e.g., `VendorProfile`, `TradeCategory`)
- CSS classes: kebab-case with Tailwind utilities

## Key Files

- **page.tsx**: Main app with state machine (`AppState` type controls flow)
- **geminiService.ts**: Singleton service for AI interactions with fallback responses
- **types/index.ts**: Central type definitions for domain models
- **languages.ts**: Translation keys and language metadata
- **categories.ts**: Business categories and subcategories

## Styling Approach

- Tailwind utility classes directly in JSX
- Custom classes defined in `globals.css`: `glass`, `input-glass`, `btn-*`
- Responsive design with mobile-first approach
- Custom color system via Tailwind config

## Data Flow

1. User interaction → Component event handler
2. Event handler calls parent callback (props)
3. Parent updates state in `page.tsx`
4. State change triggers re-render
5. AI service called when needed (async)
6. Response updates state → UI updates

## Type System

- Shared types in `app/types/index.ts`
- Component prop interfaces defined inline or at top of file
- Optional strict typing (tsconfig has `strict: false`)
- Explicit return types for service methods
