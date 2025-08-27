# Project Structure

## Root Directory Layout
```
krytos-ai-pitch-deck/
├── .kiro/                  # Kiro IDE configuration and steering rules
│   └── steering/           # AI assistant guidance files
├── index.html             # Main presentation file (9 slides)
├── app.js                 # Presentation logic and interactivity
├── style.css              # Complete design system with CSS variables
├── backup.html            # Backup version of presentation
├── main.py                # Minimal Python script (placeholder)
├── pitch.md               # Written pitch script with delivery notes (~3 min)
└── README.md              # Project documentation (currently empty)
```

## File Organization Principles

### Core Presentation Files
- **index.html**: Contains all 9 slide content and structure - single source of truth for presentation content
- **app.js**: Modular JavaScript with 3 main classes for presentation functionality, transitions, and utilities
- **style.css**: Comprehensive design system with CSS custom properties, dark/light mode support

### Content and Documentation
- **pitch.md**: Contains the written pitch script with timing notes and delivery guidance (~420 words, 3 minutes)
- **README.md**: Currently empty - should contain project setup and usage instructions

### Slide Structure (9 slides total)
1. Title slide - KrytosAI branding
2. Problem - Workforce shortage statistics
3. Solution - AI-powered security benefits
4. Market - TAM/SAM/SOM analysis
5. Competitive Analysis - Competitor weaknesses vs advantages
6. Team - Team member profiles and experience
7. Financial - 5-year projections and assumptions
8. Target Markets - Finance sector focus and strategy
9. Closing - Final title slide

### Development Guidelines
- Keep all presentation logic in `app.js` using ES6 classes (`PitchDeckPresentation`, `SlideTransitionManager`, `PresentationUtils`)
- Use CSS custom properties in `style.css` for consistent theming and dark/light mode
- Maintain semantic HTML structure in `index.html` with proper slide numbering
- All slide content should be directly in HTML for easy editing
- No external dependencies - self-contained presentation

### Naming Conventions
- Slide IDs: `slide-{number}` (e.g., `slide-1` through `slide-9`)
- CSS classes: Use descriptive naming (`slide-content`, `nav-btn`, `stat-card`, `market-card`, `member-card`)
- JavaScript classes: PascalCase (`PitchDeckPresentation`, `SlideTransitionManager`, `PresentationUtils`)

### Responsive Design Structure
- Mobile-first CSS approach with breakpoints at 768px and 480px
- Touch gesture support for mobile presentation (swipe left/right)
- Fullscreen support with F11 key and dedicated button
- Auto-hide cursor functionality for presentation mode
- Grid-based layouts that collapse to single column on mobile