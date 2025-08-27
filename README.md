# KrytosAI Pitch Deck

A professional, interactive presentation deck for KrytosAI - an AI-powered cybersecurity platform addressing the global shortage of cybersecurity professionals.

## 🚀 Overview

This project is a fully interactive, web-based pitch deck built with vanilla HTML, CSS, and JavaScript. The presentation showcases KrytosAI's solution to the cybersecurity workforce shortage through AI-powered threat detection and 24/7 monitoring capabilities.

**Recent Updates**: Enhanced with CSP-safe interactive features including animated counters with intersection observer, particle effects, interactive card modals, progressive disclosure, and 3D visual effects - all implemented without external dependencies for maximum security and performance. Latest optimization removed floating visual elements to improve performance while maintaining smooth number animations for market statistics (TAM, SAM, shortage statistics) that trigger when slides come into view.

### Key Features

- **Interactive Navigation**: Keyboard controls (arrow keys, Home/End), touch gestures, and navigation buttons
- **Fullscreen Presentation Mode**: F11 key or dedicated button with auto-hide cursor
- **Progress Tracking**: Visual progress bar and slide indicators
- **Responsive Design**: Mobile-first approach with touch/swipe support
- **Smooth Animations**: Staggered content loading and slide transitions
- **Dark/Light Mode Support**: Automatic theme detection with manual override capability

### Enhanced Interactive Features

#### CSP-Safe Enhancements (csp-safe-enhancements.js)
- **Security-First Architecture**: All enhancements built without external CDN dependencies for Content Security Policy compliance
- **Animated Counters**: Smooth number animations with intersection observer for performance - triggers when slides enter viewport
  - Shortage statistics (4.8 million professionals)
  - Market fill rate (72% of roles filled)
  - TAM value ($25.4 billion) with customizable animation duration and easing
- **Interactive Particle System**: Canvas-based particle effects using vanilla JavaScript with physics simulation
- **Enhanced Card Interactions**: Hover effects, modal dialogs, and progressive disclosure with smart slide targeting
- **3D Visual Effects**: CSS transform-based 3D transitions and parallax mouse tracking
- **Self-Contained Animations**: Pure CSS and vanilla JavaScript animations without external libraries
- **Progressive Enhancement**: Core functionality remains intact with optional enhancements that don't rely on third-party resources
- **Performance Optimized**: Lightweight implementations focused on essential interactive features with requestAnimationFrame optimization

## 📋 Presentation Content

The deck contains **9 slides** covering:

1. **Title Slide** - KrytosAI branding and introduction
2. **Problem** - Global cybersecurity workforce shortage (4.8M professionals)
3. **Solution** - AI-powered security benefits and capabilities
4. **Market Analysis** - TAM ($25.4B), SAM ($15B), SOM ($150-300M)
5. **Competitive Analysis** - Competitor weaknesses vs. our advantages
6. **Team** - Leadership profiles and experience
7. **Financial Overview** - 5-year projections and key assumptions
8. **Target Markets** - Finance sector focus and go-to-market strategy
9. **Closing** - Final branding slide

## 🛠 Technology Stack

### Frontend
- **HTML5**: Semantic markup with 9 structured slides
- **CSS3**: Custom design system with CSS variables, responsive grid layouts, advanced animations
- **Vanilla JavaScript**: ES6+ classes for presentation logic and interactivity
- **CSP-Safe Architecture**: No external CDN dependencies, all functionality self-contained

### Architecture
- **Single Page Application**: Client-side presentation with no build system required
- **Component-based JavaScript**: Modular classes for clean separation of concerns
- **Progressive Enhancement**: Accessible base experience with enhanced interactions

### JavaScript Classes
- `PitchDeckPresentation`: Main presentation controller and navigation
- `SlideTransitionManager`: Handles slide transition effects and animations
- `PresentationUtils`: Touch support, fullscreen functionality, and utilities
- `CSPSafeEnhancements`: Security-compliant interactive features including:
  - Animated counters with intersection observer
  - Canvas-based particle system
  - Interactive card modals and hover effects
  - Progressive disclosure components
  - 3D visual effects and mouse parallax
  - Enhanced animations with optimized performance

## 🚀 Quick Start

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Optional: Local web server for development

### Running the Presentation

#### Option 1: Direct File Access
```bash
# Main presentation
open index.html
# Enhanced features demo
open enhanced-features.html
# or double-click either file in your file explorer
```

#### Option 2: Local Development Server
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Node.js (if you have http-server installed)
npx http-server

# PHP
php -S localhost:8000
```

Then navigate to `http://localhost:8000` in your browser.

### CSP-Safe Architecture

The presentation uses a Content Security Policy (CSP) compliant architecture with enhanced interactive features:

```html
<script src="csp-safe-enhancements.js"></script>
```

#### Enhanced Interactive Features

- **Animated Counters**: Real-time number animations triggered by scroll intersection with customizable targets and durations
  - Market statistics: TAM ($25.4B), shortage (4.8M), fill rate (72%)
  - Smooth easing functions and performance-optimized requestAnimationFrame
- **Particle System**: Canvas-based floating particles with physics simulation and collision detection
- **Interactive Cards**: Hover effects with modal dialogs and detailed information overlays
- **Progressive Disclosure**: Expandable content cards with "Read More" functionality (selectively applied - excluded from Solution slide for optimal presentation flow)
- **3D Effects**: CSS transform-based 3D hover effects and mouse parallax tracking
- **Visual Enhancements**: Floating security icons and smooth slide entrance animations with staggered timing

Key benefits of the CSP-safe approach:

1. **Security**: No external CDN dependencies reduce attack surface
2. **Reliability**: All functionality works offline without external resources
3. **Performance**: Lightweight, optimized code without third-party bloat
4. **Compliance**: Meets strict Content Security Policy requirements for enterprise environments
5. **Interactivity**: Rich user experience without compromising security

## 🎮 Controls & Navigation

### Keyboard Controls
- **Arrow Keys**: Navigate between slides (Left/Right or Up/Down)
- **Home**: Jump to first slide
- **End**: Jump to last slide
- **F11**: Toggle fullscreen mode

### Touch Controls (Mobile)
- **Swipe Left**: Next slide
- **Swipe Right**: Previous slide

### Mouse Controls
- **Navigation Buttons**: Previous/Next buttons at bottom
- **Slide Indicators**: Click dots to jump to specific slides
- **Fullscreen Button**: Top-right corner button
- **Interactive Cards**: Hover for 3D effects, click for detailed modal dialogs with backdrop blur
- **Progressive Disclosure**: Click "Read More" buttons on description cards (smart targeting excludes Solution slide)
- **Particle Interaction**: Background particles respond to mouse movement with physics simulation
- **3D Hover Effects**: Cards tilt and lift on mouse hover with parallax tracking and smooth transitions
- **Animated Counters**: Watch numbers count up smoothly when slides enter viewport

### Voice Controls (if supported)
- **Voice Button**: Microphone button in top-right corner
- **Commands**: "next", "previous"/"back", "fullscreen", "slide [number]"
- **Browser Support**: Chrome/Edge with Web Speech API

## 📁 Project Structure

```
krytos-ai-pitch-deck/
├── .kiro/                     # Kiro IDE configuration
│   ├── hooks/                 # Automated workflow hooks
│   └── steering/              # AI assistant guidance files
├── index.html                 # Main presentation (9 slides)
├── enhanced-features.html     # Enhanced interactive features demo
├── app.js                     # Core presentation logic and interactivity
├── csp-safe-enhancements.js   # CSP-compliant enhanced features
├── 3d-enhancements.js         # Legacy 3D effects (not loaded by default)
├── interactive-elements.js    # Legacy interactive components (not loaded by default)
├── realtime-data.js           # Legacy real-time features (not loaded by default)
├── style.css                  # Complete design system with CSS variables
├── backup.html                # Backup version of presentation
├── main.py                    # Minimal Python script (placeholder)
├── pitch.md                   # Written pitch script (~3 min delivery)
└── README.md                  # This documentation
```

### Core Files

- **`index.html`**: Contains all slide content and structure with CSP-safe script loading
- **`app.js`**: Core presentation functionality and navigation logic
- **`csp-safe-enhancements.js`**: Enhanced interactive features including:
  - Animated counters with intersection observer (shortage: 4.8M, fill rate: 72%, TAM: $25.4B)
  - Canvas-based particle system with physics simulation and collision detection
  - Interactive card modals and hover effects with backdrop blur
  - Progressive disclosure components (with smart slide-specific exclusions for optimal UX)
  - 3D visual effects and mouse parallax tracking with smooth transitions
  - Entrance animations with staggered timing and optimized visual effects
- **`style.css`**: Comprehensive design system with dark/light mode support
- **`pitch.md`**: Written pitch script with timing notes (420 words, ~3 minutes)

### Legacy Files (Not Loaded by Default)
- **`enhanced-features.html`**: Demo of features requiring external CDN libraries
- **`3d-enhancements.js`**: 3D transition effects with external dependencies
- **`interactive-elements.js`**: Advanced interactive components requiring external libraries
- **`realtime-data.js`**: Real-time data features with external dependencies

## 🎨 Design System

### CSS Custom Properties
The project uses a comprehensive design system with CSS variables for:
- **Colors**: Primary, secondary, text, background, and status colors
- **Typography**: Font families, sizes, weights, and line heights
- **Spacing**: Consistent spacing scale from 1px to 32px
- **Border Radius**: Standardized corner radius values
- **Shadows**: Layered shadow system for depth
- **Animation**: Duration and easing functions

### Responsive Breakpoints
- **Mobile**: < 480px (single column layouts)
- **Tablet**: 480px - 768px (adapted grid layouts)
- **Desktop**: > 768px (full grid layouts)

### Theme Support
- **Automatic**: Respects system preference (`prefers-color-scheme`)
- **Manual**: Data attributes for explicit theme control
- **Colors**: Optimized contrast ratios for accessibility

## 🔄 Architecture Migration

### From External Dependencies to CSP-Safe

This project has undergone a significant architectural migration to improve security and compliance:

#### Previous Architecture (Legacy)
- External CDN dependencies for Chart.js, Particles.js, and Typed.js
- Complex 3D effects requiring external libraries
- Network-dependent functionality

#### Current Architecture (CSP-Safe)
- Self-contained vanilla JavaScript implementations
- CSS-based animations and transitions
- Zero external dependencies
- Offline-first functionality

## 🔒 Security & Architecture Changes

### Recent Enhancements (Latest Update)

**Performance Optimization**: The latest update focuses on performance improvements by removing floating visual elements while maintaining all core interactive functionality. This optimization reduces resource usage and improves overall presentation smoothness without sacrificing user experience.

**Animated Counter Integration**: The presentation features smooth animated counters for key statistics that trigger when slides enter the viewport. Market data including TAM ($25.4 billion), workforce shortage (4.8 million), and fill rate (72%) animate with customizable durations and easing functions using intersection observer for optimal performance.

**Progressive Disclosure Optimization**: The CSP-safe enhancements include intelligent slide-specific targeting for the "Read More" functionality. The Solution slide (slide-3) has been excluded from progressive disclosure to maintain optimal presentation flow and visual consistency, ensuring key solution benefits remain fully visible without requiring user interaction.

### CSP-Safe Implementation

The presentation has been refactored to use a Content Security Policy (CSP) compliant architecture with rich interactive features:

#### Key Changes
- **Removed External CDN Dependencies**: No longer loads Chart.js, Particles.js, or Typed.js from external sources
- **Enhanced Interactive Features**: Implemented rich animations and effects using vanilla JavaScript:
  - Animated counters with smooth easing and intersection observer
  - Canvas-based particle system with physics simulation
  - Interactive card modals with backdrop blur effects
  - Progressive disclosure with expandable content
  - 3D hover effects and mouse parallax tracking
  - Staggered entrance animations with performance optimization
- **Performance Optimized**: Removed resource-intensive floating elements while maintaining core functionality
- **Self-Contained Enhancements**: All interactive features implemented using vanilla JavaScript and CSS
- **Security-First Approach**: Eliminates potential security vulnerabilities from third-party scripts
- **Enterprise-Ready**: Meets strict CSP requirements for corporate and government environments

#### Migration from External Libraries

The following external dependencies have been replaced with CSP-safe alternatives:

```javascript
// Before: External CDN dependencies
<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
<script src="https://cdn.jsdelivr.net/npm/particles.js@2.0.0/particles.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/typed.js@2.0.12"></script>

// After: CSP-safe implementation
<script src="csp-safe-enhancements.js"></script>
```

#### Benefits of CSP-Safe Architecture

1. **Enhanced Security**: No external script execution reduces attack surface
2. **Offline Functionality**: Presentation works completely offline
3. **Faster Loading**: No external network requests for dependencies
4. **Optimized Performance**: Streamlined animations and effects for smooth operation
5. **Compliance**: Meets enterprise Content Security Policy requirements
6. **Reliability**: No dependency on external CDN availability

### Legacy Features Demo

The `enhanced-features.html` file remains available as a demonstration of advanced features that require external libraries, but is not part of the main presentation flow.

## 🔧 Customization

### Modifying Content
1. **Slide Content**: Edit HTML directly in `index.html`
2. **Styling**: Modify CSS variables in `style.css` for consistent theming
3. **Core Functionality**: Extend JavaScript classes in `app.js`
4. **Interactive Features**: Customize components in `interactive-elements.js`

### Adding CSP-Safe Interactive Elements
1. **Animated Counters**: Implement scroll-triggered number animations with intersection observer
   - Configure target values, animation duration, and easing functions
   - Use requestAnimationFrame for smooth performance
   - Example: TAM counter animates from 0 to 25.4 over 2.5 seconds with cubic easing
2. **Interactive Cards**: Build hover effects and modal dialogs using DOM manipulation
3. **Particle Systems**: Create canvas-based visual effects with vanilla JavaScript and physics simulation
4. **Progressive Disclosure**: Add expandable content with "Read More" functionality (with slide-specific targeting for optimal UX)
5. **3D Effects**: Use CSS transforms for hover animations and mouse parallax
6. **Performance-Optimized Animations**: Implement entrance animations with staggered timing while avoiding resource-intensive effects

### Adding Slides
1. Add new slide HTML structure in `index.html`
2. Update `totalSlides` property in `PitchDeckPresentation` class
3. Add corresponding styles if needed
4. Update interactive elements if they reference specific slide content

### Extending CSP-Safe Features
```javascript
// Add to csp-safe-enhancements.js
class CSPSafeEnhancements {
    constructor() {
        this.initCustomFeatures();
    }
    
    initCustomFeatures() {
        // Implement features using vanilla JavaScript
        // No external dependencies required
        this.setupAnimatedCounters();
    }
    
    // Example: Animated counter implementation
    setupAnimatedCounters() {
        const counters = [
            { id: 'tam-counter', target: 25.4, duration: 2500 },
            { id: 'shortage-counter', target: 4.8, duration: 2000 },
            { id: 'filled-counter', target: 72, duration: 1500 }
        ];
        
        counters.forEach(counter => {
            const element = document.getElementById(counter.id);
            if (element) {
                this.observeAndAnimate(element, counter);
            }
        });
    }
    
    // Example: Slide-specific feature targeting
    setupProgressiveDisclosure() {
        const descriptionCards = document.querySelectorAll('.description-card');
        
        descriptionCards.forEach(card => {
            // Smart targeting - exclude specific slides for optimal UX
            const solutionSlide = document.getElementById('slide-3');
            if (solutionSlide && solutionSlide.contains(card)) {
                return; // Skip adding functionality to maintain presentation flow
            }
            
            // Apply enhancement to other slides
            this.addReadMoreFunctionality(card);
        });
    }
}
```

### Changing Themes
```css
:root {
  --color-primary: #your-color;
  --color-background: #your-background;
  /* Modify other CSS variables as needed */
}
```

## 📱 Mobile Optimization

- **Touch Gestures**: Swipe navigation with threshold detection
- **Responsive Typography**: Scales appropriately across devices
- **Optimized Layouts**: Grid systems collapse to single columns
- **Performance**: Minimal JavaScript and optimized animations
- **Interactive Elements**: Touch-friendly hover effects and modal interactions
- **Voice Navigation**: Mobile browser support varies (primarily Chrome/Edge)

## 🌐 Browser Compatibility

### Core Features (Supported in all modern browsers)
- Slide navigation and transitions
- Responsive design and touch gestures
- CSS animations and transitions
- Intersection Observer API

### CSP-Safe Enhanced Features
- **Custom Animations**: All modern browsers (CSS transitions and vanilla JavaScript)
- **Interactive Elements**: All modern browsers (DOM manipulation)
- **Visual Effects**: All modern browsers (CSS transforms and keyframes)
- **Data Visualization**: All modern browsers (SVG and CSS)

### Fallback Behavior
- CSP-safe enhancements gracefully degrade in older browsers
- All features implemented with progressive enhancement principles
- Core presentation functionality remains intact without JavaScript
- No external dependencies means no network-related failures

## ♿ Accessibility Features

- **Keyboard Navigation**: Full keyboard control support
- **Voice Navigation**: Speech recognition for hands-free control (Chrome/Edge)
- **Focus Management**: Visible focus indicators and logical tab order
- **Semantic HTML**: Proper heading hierarchy and ARIA labels
- **Color Contrast**: WCAG compliant color combinations
- **Screen Reader Support**: Descriptive text and proper markup
- **Progressive Enhancement**: Core functionality works without JavaScript, enhanced features layer on top

## 🚀 Deployment

### Static Hosting
Deploy to any static hosting service:
- **Netlify**: Drag and drop the project folder
- **Vercel**: Connect your Git repository
- **GitHub Pages**: Enable in repository settings
- **AWS S3**: Upload files to S3 bucket with static hosting

### CDN Integration
For production use, consider:
- Optimizing images and assets
- Enabling gzip compression
- Setting appropriate cache headers
- Using a CDN for global distribution

### CSP-Safe Deployment
The CSP-safe architecture simplifies deployment:
- No external dependencies to manage or monitor
- Works completely offline without network connectivity
- Meets strict Content Security Policy requirements
- Faster loading times without external resource requests
- Enhanced security posture for enterprise environments

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is proprietary to KrytosAI. All rights reserved.

## 📞 Contact

For questions about this presentation or KrytosAI:
- **Company**: KrytosAI
- **Focus**: AI-Powered Cybersecurity Solutions
- **Market**: Enterprise cybersecurity with focus on finance sector

---

*Built with ❤️ for the future of cybersecurity*