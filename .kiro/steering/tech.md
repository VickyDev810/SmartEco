# Technology Stack

## Core Framework

- **Next.js 14** with App Router (experimental appDir enabled)
- **React 18** with TypeScript
- **TypeScript** (strict mode disabled in tsconfig)

## Styling & UI

- **Tailwind CSS 3.3** with custom theme configuration
- Custom color palette: `mandi-green`, `mandi-blue`, `primary`, `neutral`
- Custom animations: `float`, `fade-in`, `slide-up`, `scale-in`
- Glass morphism effects via custom CSS classes (`glass`, `input-glass`)
- Professional light theme with soft shadows

## AI & Voice

- **Google Gemini Pro API** (`@google/generative-ai`) - AI responses, negotiation, market analysis
- **Web Speech API** - Browser-native voice recognition and synthesis
- Model: `gemini-2.5-flash`

## Key Libraries

- `lucide-react` - Icon library
- `uuid` - Unique ID generation
- `autoprefixer` & `postcss` - CSS processing

## Environment Variables

Required in `.env.local`:
```
NEXT_PUBLIC_GEMINI_API_KEY=your_api_key_here
```

## Common Commands

```bash
# Development server (port 3000)
npm run dev

# Production build
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## Build Configuration

- ESLint with Next.js config
- Module resolution: Node
- JSX: preserve (Next.js handles transformation)
- No strict type checking (strict: false)
- Incremental builds enabled

## Browser APIs Used

- Web Speech API (SpeechRecognition, SpeechSynthesis)
- Audio/Media APIs for voice input
- LocalStorage for client-side state (if needed)

## PWA Support

- Manifest file at `/public/manifest.json`
- Apple mobile web app capable
- Theme color: `#059669` (mandi-green)
